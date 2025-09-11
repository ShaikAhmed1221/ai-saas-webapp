const https = require("https");
const cloudinary = require("cloudinary").v2;

exports.faceSwap = async (req, res) => {
  try {
    // Validate file uploads
    if (!req.files || !req.files.source_image || !req.files.target_image) {
      return res.status(400).json({
        success: false,
        message: "Both source and target images are required",
      });
    }

    const sourceImage = req.files.source_image;
    const targetImage = req.files.target_image;

    // Check for tempFilePath (required by express-fileupload with useTempFiles: true)
    if (!sourceImage.tempFilePath || !targetImage.tempFilePath) {
      return res.status(400).json({
        success: false,
        message: "File upload failed. Temporary file paths not found.",
      });
    }

    // Upload images to Cloudinary
    const uploadToCloudinary = (filePath) =>
      new Promise((resolve, reject) => {
        cloudinary.uploader.upload(
          filePath,
          { folder: "face-swap" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result.secure_url);
          }
        );
      });

    const sourceUrl = await uploadToCloudinary(sourceImage.tempFilePath);
    const targetUrl = await uploadToCloudinary(targetImage.tempFilePath);

    // Prepare Deepfake API payload
    const postData = JSON.stringify({
      source: sourceUrl,
      target: targetUrl,
    });

    const options = {
      method: "POST",
      hostname: "deepfake-face-swap.p.rapidapi.com",
      path: "/swap",
      headers: {
        "x-rapidapi-key": process.env.RAPID_API_KEY,
        "x-rapidapi-host": "deepfake-face-swap.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    };

    const apiReq = https.request(options, (apiRes) => {
      let chunks = [];

      apiRes.on("data", (chunk) => {
        chunks.push(chunk);
      });

      apiRes.on("end", () => {
        const body = Buffer.concat(chunks).toString();
        console.log("Deepfake API Raw Response:", body);

        let parsed;
        try {
          parsed = JSON.parse(body);
        } catch (err) {
          return res.status(500).json({
            success: false,
            message: "Invalid API response",
            raw: body,
          });
        }

        const base64Image = parsed.result;
        if (!base64Image || typeof base64Image !== "string") {
          return res.status(500).json({
            success: false,
            message: "Face swap failed. No output image returned.",
            raw: parsed,
          });
        }

        const outputImageUrl = `data:image/jpeg;base64,${base64Image}`;

        res.status(200).json({
          success: true,
          data: {
            output_image_url: outputImageUrl,
          },
        });
      });
    });

    apiReq.on("error", (error) => {
      console.error("API Request Error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to contact Deepfake API",
        error: error.message,
      });
    });

    // Optional: increase timeout to avoid premature disconnect
    apiReq.setTimeout(30000);
    apiReq.on("timeout", () => {
      apiReq.abort();
      return res.status(504).json({
        success: false,
        message: "Deepfake API timed out. Try again with smaller images.",
      });
    });

    apiReq.write(postData);
    apiReq.end();
  } catch (err) {
    console.error("Backend Error:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};
