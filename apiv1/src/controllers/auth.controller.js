import {
  getAuthCookie,
  getUserInfo,
  login as loginUser,
  logout as endSession,
  updateProfile as updateProfileService,
} from "../services/auth.services.js";

// Menerima body yang sudah divalidasi, lalu mengembalikan token dan data user.
export async function login(req, res, next) {
  try {
    const result = await loginUser(req.body.email, req.body.password);
    const cookie = getAuthCookie();

    // JavaScript di browser tidak bisa membaca cookie ini.
    res.cookie(cookie.name, result.token, cookie.options);

    res.status(200).json({
      success: true,
      message: "Login berhasil",
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    next(error);
  }
}

// Mengembalikan profil user yang sedang login. Password tidak ikut dikirim.
export function infoUser(req, res, next) {
  try {
    const user = getUserInfo(req.user.id);

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
}

// Membatalkan sesi di database, lalu menghapus cookie login.
export function logout(req, res, next) {
  try {
    const cookie = getAuthCookie();
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : req.cookies?.[cookie.name];

    endSession(token);

    const { maxAge: _maxAge, ...clearOptions } = cookie.options;
    res.clearCookie(cookie.name, clearOptions);
    res.status(200).json({
      success: true,
      message: "Logout berhasil",
    });
  } catch (error) {
    next(error);
  }
}


// PUT /api/auth/profile — ubah nama, email, dan/atau password.
export async function updateProfile(req, res, next) {
  try {
    const user = await updateProfileService(req.user.id, req.body);

    res.status(200).json({
      success: true,
      message: "Profil berhasil diperbarui",
      user,
    });
  } catch (error) {
    next(error);
  }
}
