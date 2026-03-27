import error from "../utils/error.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// Protect middleware:
// Giriş yapmamış veya geçersiz token kullanan kullanıcıların
// korumalı endpoint'lere erişmesini engeller.
// Ayrıca giriş yapan kullanıcının bilgilerini req içine ekler.

const protect = (req, res, next) => {
  // 1) Header veya cookie içinden token al
  // Authorization: Bearer token
  const token =
    req.headers.authorization?.split(" ")[1] || req.cookies.token;

  // 2) Token yoksa hata döndür
  if (!token) {
    return next(error(401, "Yetkisiz erişim. Lütfen giriş yapın."));
  }

  try {
    // 3) Token geçerli mi kontrol et
    const payload = jwt.verify(token, process.env.JWT_TOKEN);

    // 4) Kullanıcı bilgilerini req nesnesine ekle
    req.userId = payload.id;
    req.role = payload.role; // örn: admin, customer, staff
    req.isAdmin = payload.isAdmin || false;

    // 5) Sonraki middleware/controller'a geç
    next();
  } catch (err) {
    return next(
      error(403, "Oturum geçersiz veya süresi dolmuş. Lütfen tekrar giriş yapın.")
    );
  }
};

export default protect;