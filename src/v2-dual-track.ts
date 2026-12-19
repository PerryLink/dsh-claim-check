export interface DualTrackClaimVerdict {
  claimId: string;
  literalTrack: {
    evidenceTier: 'deterministic_literal';
    matched: boolean;
    anchorSha256?: string;
  };
  semanticTrack?: {
    evidenceTier: 'semantic_nli';
    entailmentScore: number;
    escalateToHuman: boolean;
  };
}

/**
 * Separates deterministic byte-anchored literal verification from optional LLM/Laya NLI
 * semantic scoring so the two evidence tiers are never conflated.
 */
export function buildDualTrackClaimVerdict(input: {
  claimId: string;
  literalMatched: boolean;
  anchorSha256?: string;
  nliScore?: number;
  abstainThreshold?: number;
}): DualTrackClaimVerdict {
  const threshold = input.abstainThreshold ?? 0.65;
  const result: DualTrackClaimVerdict = {
    claimId: input.claimId,
    literalTrack: {
      evidenceTier: 'deterministic_literal',
      matched: input.literalMatched,
      ...(input.anchorSha256 !== undefined ? { anchorSha256: input.anchorSha256 } : {}),
    },
  };
  if (typeof input.nliScore === 'number' && Number.isFinite(input.nliScore)) {
    result.semanticTrack = {
      evidenceTier: 'semantic_nli',
      entailmentScore: input.nliScore,
      escalateToHuman: input.nliScore < threshold,
    };
  }
  return result;
}
