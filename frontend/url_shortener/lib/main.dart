import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get_storage/get_storage.dart';
import 'theme/app_theme.dart';
import 'screens/welcome_screen.dart';
import 'screens/home_screen.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await GetStorage.init();
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
    ),
  );
  runApp(const SnipifyApp());
}

class SnipifyApp extends StatelessWidget {
  const SnipifyApp({super.key});

  @override
  Widget build(BuildContext context) {
    final isLoggedIn = GetStorage().hasData('user');
    return MaterialApp(
      title: 'Snipify',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.dark,
      home: isLoggedIn ? const HomeScreen() : const WelcomeScreen(),
    );
  }
}
