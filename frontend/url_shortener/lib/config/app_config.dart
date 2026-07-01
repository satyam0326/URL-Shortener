/// Edit the URLs below to match your environment.
///
/// - [chromeBaseUrl]  → used when running on Chrome / web
/// - [mobileBaseUrl] → used when running on a physical Android/iOS device
///                     set this to your machine's local IP, e.g. http://192.168.1.5:5000
///
/// The app picks the right one automatically via [AppConfig.baseUrl].

import 'package:flutter/foundation.dart' show kIsWeb;

class AppConfig {
  // ── Change these ────────────────────────────────────────────────
  static const String chromeBaseUrl = 'http://localhost:3000';
  static const String mobileBaseUrl = 'http://192.168.137.1:3000';
  // ────────────────────────────────────────────────────────────────

  static String get baseUrl => kIsWeb ? chromeBaseUrl : mobileBaseUrl;

  // Endpoints
  static String get registerEndpoint => '$baseUrl/userregister';
  static String get loginEndpoint => '$baseUrl/userlogin';
  static String get urlSubmitEndpoint => '$baseUrl/urlsubmit';
  static String get userUrlsEndpoint => '$baseUrl/getuserurl';
  static String deleteUrlEndpoint(String id) => '$baseUrl/deleteurl/$id';
  static String shortUrlRedirect(String code) => '$baseUrl/$code';
}
