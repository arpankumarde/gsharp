import axios from "axios";

const codeSubmission = async (code: string, language_id: number, stdin: string = "") => {
  const options = {
    method: "POST",
    url: `${process.env.NEXT_PUBLIC_CODE_API_BASE}/submissions`,
    params: {
      base64_encoded: "true",
      fields: "*",
    },
    headers: {
      "content-type": "application/json",
      "Content-Type": "application/json",
      "X-RapidAPI-Key": process.env.NEXT_PUBLIC_CODE_API_KEY,
      "X-RapidAPI-Host": process.env.NEXT_PUBLIC_CODE_API_HOST,
    },
    data: {
      language_id,
      source_code: btoa(code),
      stdin: stdin ? btoa(stdin) : "",
    },
  };

  try {
    const response = await axios.request(options);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export default codeSubmission;
