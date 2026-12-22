import { describe, expect, it } from 'vitest';
import { buildDualTrackClaimVerdict } from '../src/v2-dual-track.js';

describe('dsh-claim-verify v2 dual-track evidence isolation', () => {
  it('isolates deterministic literal track from semantic NLI track', () => {
    const v = buildDualTrackClaimVerdict({
      claimId: 'cl-1',
      literalMatched: false,
      nliScore: 0.52,
      abstainThreshold: 0.65,
    });
    expect(v.literalTrack.evidenceTier).toBe('deterministic_literal');
    expect(v.semanticTrack?.evidenceTier).toBe('semantic_nli');
    expect(v.semanticTrack?.escalateToHuman).toBe(true);
  });
});
