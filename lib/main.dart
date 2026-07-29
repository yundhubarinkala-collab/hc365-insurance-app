import 'package:flutter/material.dart';

void main() {
  runApp(const HC365InsuranceApp());
}

class HC365InsuranceApp extends StatelessWidget {
  const HC365InsuranceApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'HC365 Insurance',
      debugShowCheckedModeBanner: false,
      themeMode: ThemeMode.light,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF2563EB),
          primary: const Color(0xFF2563EB),
          secondary: const Color(0xFF06B6D4),
          tertiary: const Color(0xFF7C3AED),
          surface: Colors.white,
          background: const Color(0xFFF8FAFC),
        ),
        cardTheme: CardTheme(
          elevation: 2,
          shadowColor: const Color(0xFF2563EB).withOpacity(0.08),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(20),
          ),
        ),
      ),
      home: Scaffold(
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(Icons.verified_user_rounded, size: 80, color: Color(0xFF2563EB)),
              const SizedBox(height: 16),
              const Text(
                'HC365 Insurance',
                style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold, color: Color(0xFF2563EB)),
              ),
              const SizedBox(height: 8),
              const Text('Flutter 3 Web Premium Application', style: TextStyle(color: Colors.grey)),
            ],
          ),
        ),
      ),
    );
  }
}
