import { GoogleGenAI } from '@google/genai';

const LOCAL_STORAGE_API_KEY = 'ww2_archive_gemini_api_key';

export const getStoredApiKey = (): string => {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem(LOCAL_STORAGE_API_KEY) || '';
};

export const saveApiKey = (key: string): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LOCAL_STORAGE_API_KEY, key.trim());
};

export const clearApiKey = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(LOCAL_STORAGE_API_KEY);
};

export interface AiAnalysisResponse {
  tacticalShift: string;
  strategicImpact: string;
  probabilityOfSuccess: string;
  decisiveFactors: string[];
  detailedAnalysis: string;
}

export const analyzeCustomWhatIfScenario = async (
  premise: string,
  userApiKey?: string
): Promise<AiAnalysisResponse> => {
  const apiKey = userApiKey || getStoredApiKey();

  if (!apiKey) {
    throw new Error('API_KEY_REQUIRED');
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `당신은 제2차 세계대전 최고 권위의 군사 사학자이자 전략 전술 분석관입니다.
사용자가 제시한 2차 세계대전의 가상 역사(What-If) 시나리오나 무기 간의 가상 교전(Weapon Duel)을 역사적 고증, 병기 제원(장갑 관통력, 탄도학, 항속거리, 레이더), 당시 보급 상황과 교리를 엄격하게 적용하여 냉철하고 전문적으로 분석해 주세요.

반드시 다음 JSON 형식으로만 응답해야 합니다. 마크다운 백틱 코드블록 없이 순수 JSON만 출력하세요:
{
  "tacticalShift": "단기 전술적 전황 변화 (1~2문장 요약)",
  "strategicImpact": "전쟁 전체 판도 및 전선에 미친 전략적 파급 효과 (1~2문장 요약)",
  "probabilityOfSuccess": "가상 시나리오의 성공 또는 우세 확률 (예: '연합군 돌파 성공률 75% / 독일군 저지율 25%')",
  "decisiveFactors": [
    "결정적 승패 요인 1 (무기/보급/지형/레이더 등 구체적 기술)",
    "결정적 승패 요인 2",
    "결정적 승패 요인 3"
  ],
  "detailedAnalysis": "3~5문단 분량의 군사학적 심층 해설 및 역사적 고증 분석 리포트"
}`;

  const prompt = `다음 제2차 세계대전 What-If 시나리오를 심층 분석해 주십시오:\n\n"${premise}"`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.4,
      },
    });

    const text = response.text || '';
    // Clean potential markdown wrappers
    const cleanedText = text
      .replace(/```json/gi, '')
      .replace(/```/g, '')
      .trim();

    const parsed: AiAnalysisResponse = JSON.parse(cleanedText);
    return parsed;
  } catch (error: any) {
    console.error('Gemini API Analysis Error:', error);
    throw error;
  }
};
