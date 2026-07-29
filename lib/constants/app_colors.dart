import 'package:flutter/material.dart';

class AppColors {
  // Theme Colors
  static const Color primary = Color(0xFF2563EB);
  static const Color secondary = Color(0xFF06B6D4);
  static const Color accent = Color(0xFF7C3AED);
  static const Color background = Color(0xFFF8FAFC);
  static const Color cardLight = Colors.white;
  static const Color cardDark = Color(0xFF1E293B);

  // Gradient Colors
  static const Color walletGreen = Color(0xFF10B981);
  static const Color walletPurple = Color(0xFF7C3AED);
  static const LinearGradient walletGradient = LinearGradient(
    colors: [walletGreen, walletPurple],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  // Payment Colors
  static const Color paymentGreen = Color(0xFF059669);
  static const Color paymentLightGreen = Color(0xFFD1FAE5);

  // Status Colors
  static const Color success = Color(0xFF10B981);
  static const Color warning = Color(0xFFF59E0B);
  static const Color error = Color(0xFFEF4444);
  static const Color info = Color(0xFF3B82F6);

  // Text Colors
  static const Color textPrimaryLight = Color(0xFF0F172A);
  static const Color textSecondaryLight = Color(0xFF64748B);
  static const Color textPrimaryDark = Color(0xFFF8FAFC);
  static const Color textSecondaryDark = Color(0xFF94A3B8);

  // Borders & Shadows
  static const double borderRadius = 20.0;
  static List<BoxShadow> softShadow = [
    BoxShadow(
      color: const Color(0xFF2563EB).withOpacity(0.08),
      blurRadius: 20,
      offset: const Offset(0, 8),
    ),
  ];
}
