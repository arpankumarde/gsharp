import axios from "axios";

const checkStatus = async (token: string) => {
  const options = {
    method: "GET",
    url: `${process.env.NEXT_PUBLIC_CODE_API_BASE}/submissions/${token}`,
    params: {
      base64_encoded: "true",
      fields: "*",
    },
    headers: {
      "X-RapidAPI-Key": process.env.NEXT_PUBLIC_CODE_API_KEY,
      "X-RapidAPI-Host": process.env.NEXT_PUBLIC_CODE_API_HOST,
    },
  };

  try {
    const response = await axios.request(options);

    if (response.data.status?.description === "Processing") {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return await checkStatus(token);
    }

    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export default checkStatus;
