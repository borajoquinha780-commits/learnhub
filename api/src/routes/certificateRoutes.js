const express = require("express");

const router = express.Router();

const CertificateController =
  require("../controllers/CertificateController");

router.get(
  "/certificates/:userId",
  CertificateController.getCertificate
);

router.get(
  "/certificates/:userId",
  CertificateController.listCertificates
);

router.post(
  "/certificates/:userId/generate",
  CertificateController.getCertificate
);

module.exports = router;