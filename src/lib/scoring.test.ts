import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { QUIZ_QUESTIONS, TOTAL_QUESTIONS } from "../data/questions.ts";
import { resolveResultContent } from "../data/results.ts";
import { areAllQuestionsAnswered, calculateQuizScore } from "./scoring.ts";
import { identitySchema } from "./validation.ts";

describe("QUIZ_QUESTIONS configuration", () => {
  it("memiliki tepat 8 pertanyaan dengan bobot non-negatif dan maksimum simetris", () => {
    assert.equal(TOTAL_QUESTIONS, 8);
    assert.equal(QUIZ_QUESTIONS.length, 8);

    const maxPerStyle = { visual: 0, auditory: 0, kinesthetic: 0 };

    for (const q of QUIZ_QUESTIONS) {
      assert.ok(q.options.length >= 3);
      maxPerStyle.visual += Math.max(...q.options.map((o) => o.scores.visual));
      maxPerStyle.auditory += Math.max(...q.options.map((o) => o.scores.auditory));
      maxPerStyle.kinesthetic += Math.max(...q.options.map((o) => o.scores.kinesthetic));

      for (const option of q.options) {
        assert.ok(option.scores.visual >= 0);
        assert.ok(option.scores.auditory >= 0);
        assert.ok(option.scores.kinesthetic >= 0);
      }
    }

    assert.equal(maxPerStyle.visual, 24);
    assert.equal(maxPerStyle.auditory, 24);
    assert.equal(maxPerStyle.kinesthetic, 24);
  });
});

describe("Weighted Scoring Engine & Tie Handling", () => {
  it("menghasilkan dominan Visual ketika seluruh opsi visual dipilih", () => {
    const answers = Object.fromEntries(QUIZ_QUESTIONS.map((q) => [q.id, `${q.id}-a`]));
    assert.equal(areAllQuestionsAnswered(answers), true);

    const result = calculateQuizScore(answers);
    assert.equal(result.scores.visual, 24);
    assert.equal(result.dominant, "visual");
    assert.equal(result.secondary, null);
    assert.equal(result.profileKind, "single");
    assert.equal(result.totalScore, 27);
  });

  it("menghasilkan dominan Auditori ketika seluruh opsi auditori dipilih", () => {
    const answers = Object.fromEntries(QUIZ_QUESTIONS.map((q) => [q.id, `${q.id}-b`]));
    const result = calculateQuizScore(answers);
    assert.equal(result.scores.auditory, 24);
    assert.equal(result.dominant, "auditory");
    assert.equal(result.secondary, null);
    assert.equal(result.profileKind, "single");
  });

  it("menghasilkan dominan Kinestetik ketika seluruh opsi kinestetik dipilih", () => {
    const answers = Object.fromEntries(QUIZ_QUESTIONS.map((q) => [q.id, `${q.id}-c`]));
    const result = calculateQuizScore(answers);
    assert.equal(result.scores.kinesthetic, 24);
    assert.equal(result.dominant, "kinesthetic");
    assert.equal(result.secondary, null);
    assert.equal(result.profileKind, "single");
  });

  it("menangani seri 2 kategori (Visual + Auditori) dengan prioritas Visual lalu Auditori", () => {
    const answers = {
      q1: "q1-a",
      q2: "q2-b",
      q3: "q3-a",
      q4: "q4-a",
      q5: "q5-b",
      q6: "q6-a",
      q7: "q7-b",
      q8: "q8-b",
    };
    const result = calculateQuizScore(answers);
    assert.deepEqual(result.scores, { visual: 13, auditory: 13, kinesthetic: 1 });
    assert.equal(result.dominant, "visual");
    assert.equal(result.secondary, "auditory");
    assert.equal(result.profileKind, "dual");

    const content = resolveResultContent(result);
    assert.match(content.headline, /Visual & Auditori/);
  });

  it("menangani seri 2 kategori (Auditori + Kinestetik) dengan prioritas Auditori lalu Kinestetik", () => {
    const answers = {
      q1: "q1-b",
      q2: "q2-c",
      q3: "q3-b",
      q4: "q4-b",
      q5: "q5-c",
      q6: "q6-b",
      q7: "q7-c",
      q8: "q8-c",
    };
    const result = calculateQuizScore(answers);
    assert.deepEqual(result.scores, { visual: 1, auditory: 13, kinesthetic: 13 });
    assert.equal(result.dominant, "auditory");
    assert.equal(result.secondary, "kinesthetic");
    assert.equal(result.profileKind, "dual");
  });

  it("menangani seri 3 kategori (9 / 9 / 9) sebagai Combined Profile", () => {
    const answers = {
      q1: "q1-a",
      q2: "q2-c",
      q3: "q3-a",
      q4: "q4-a",
      q5: "q5-b",
      q6: "q6-c",
      q7: "q7-b",
      q8: "q8-c",
    };
    const result = calculateQuizScore(answers);
    assert.deepEqual(result.scores, { visual: 9, auditory: 9, kinesthetic: 9 });
    assert.equal(result.dominant, "visual");
    assert.equal(result.secondary, null);
    assert.equal(result.profileKind, "combined");
    assert.deepEqual(result.tiedStyles, ["visual", "auditory", "kinesthetic"]);

    const content = resolveResultContent(result);
    assert.match(content.headline, /Profil Kombinasi/);
  });

  it("bersifat deterministik untuk input yang sama", () => {
    const answers = {
      q1: "q1-a",
      q2: "q2-b",
      q3: "q3-c",
      q4: "q4-a",
      q5: "q5-b",
      q6: "q6-c",
      q7: "q7-a",
      q8: "q8-c",
    };
    assert.deepEqual(calculateQuizScore(answers), calculateQuizScore(answers));
  });
});

describe("Identity Form Zod validation", () => {
  it("menolak nama kosong dan format email tidak valid", () => {
    assert.equal(identitySchema.safeParse({ name: "   ", email: "budi@mail.com" }).success, false);
    assert.equal(identitySchema.safeParse({ name: "Budi", email: "bukan-email" }).success, false);
    assert.equal(identitySchema.safeParse({ name: "Budi", email: "" }).success, false);
  });

  it("menerima nama dan email yang valid serta men-trim spasi", () => {
    const parsed = identitySchema.safeParse({
      name: "  Ardi Pratama  ",
      email: "  ardi@kampus.ac.id  ",
    });
    assert.equal(parsed.success, true);
    if (parsed.success) {
      assert.equal(parsed.data.name, "Ardi Pratama");
      assert.equal(parsed.data.email, "ardi@kampus.ac.id");
    }
  });
});
