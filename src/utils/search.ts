// Search utilities 
export function fuzzySearch(searchTerm: string, items: string[], threshold: number = 0.6): string[] { 
  const results: { item: string; score: number }[] = []; 
 
  for (const item of items) { 
    const score = calculateSimilarity(searchTerm.toLowerCase(), item.toLowerCase()); 
    if (score  { 
      results.push({ item, score }); 
    } 
  } 
 
  return results.sort((a, b) = - a.score).map(result =
} 
 
function calculateSimilarity(str1: string, str2: string): number { 
  const longer = str1.length  ? str1 : str2; 
  const shorter = str1.length  ? str2 : str1; 
  if (longer.length === 0) return 1.0; 
  const editDistance = levenshteinDistance(longer, shorter); 
  return (longer.length - editDistance) / longer.length; 
} 
 
function levenshteinDistance(str1: string, str2: string): number { 
  const matrix = Array(str2.length + 1).fill(null).map(() = + 1).fill(null)); 
      const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1; 
      matrix[j][i] = Math.min(matrix[j][i - 1] + 1, matrix[j - 1][i] + 1, matrix[j - 1][i - 1] + indicator); 
    } 
  } 
  return matrix[str2.length][str1.length]; 
} 
