const express = require("express");
const multer = require("multer");
const protect = require("../middleware/authMiddleware");
const {
  uploadDocument,
  getDocuments,
  getDocument,
  updateDocument,
  deleteDocument,
  summarizeDocument,
} = require("../controllers/documentController");
const { getMessages, sendMessage } = require("../controllers/chatController");
const { getStats } = require("../controllers/statsController");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 }, // 100 Mo
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      return cb(new Error("Seuls les fichiers PDF sont acceptés."));
    }
    cb(null, true);
  },
});

function uploadPdf(req, res, next) {
  upload.single("file")(req, res, (err) => {
    if (err) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({ message: "Le fichier dépasse 100 Mo." });
      }
      return res.status(400).json({ message: err.message });
    }
    next();
  });
}

router.use(protect);

router.post("/", uploadPdf, uploadDocument);
router.get("/", getDocuments);
router.get("/stats", getStats);
router.get("/:id", getDocument);
router.patch("/:id", updateDocument);
router.post("/:id/summarize", summarizeDocument);
router.get("/:id/messages", getMessages);
router.post("/:id/messages", sendMessage);
router.delete("/:id", deleteDocument);

module.exports = router;