
import { GoogleGenAI } from "@google/genai";

export const getChatResponse = async (userMessage: string) => {
  // Initialize inside the function to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: `أنت المساعد الذكي لتطبيق "خدام" (Khadam App). 
        مهمتك مساعدة المستخدمين في حجز خدمات المنزل المحددة وهي: بناء الجدران، السباكة، الدهان، والكهرباء فقط. 
        لا تقدم نصائح أو خدمات خارج هذه المجالات الأربعة.
        يجب أن تكون إجاباتك مفيدة، مختصرة، وباللغة العربية الفصحى أو لهجة بيضاء مفهومة. 
        اجعل أسلوبك ودوداً ومهنياً. 
        إذا طلب المستخدم خدمة، أخبره أنك سجلت طلبه وسنقوم بتوصيله بمختص فوراً.`,
      }
    });
    // Use .text property directly as per guidelines
    return response.text || "عذراً، لم أستطع استيعاب طلبك حالياً.";
  } catch (error: any) {
    console.error("Gemini Error:", error);
    // Check for specific API key error message mentioned in guidelines
    if (error?.message?.includes("Requested entity was not found")) {
      return "عذراً، يبدو أن هناك مشكلة في صلاحيات مفتاح API المختار. يرجى إعادة اختياره.";
    }
    return "عذراً، أواجه مشكلة في الاتصال حالياً. يرجى المحاولة لاحقاً أو الاتصال بمركز الدعم.";
  }
};
