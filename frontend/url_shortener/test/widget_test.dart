import 'package:flutter_test/flutter_test.dart';
import 'package:url_shortener/main.dart';

void main() {
  testWidgets('Welcome screen renders app name', (WidgetTester tester) async {
    await tester.pumpWidget(const SnipifyApp());
    await tester.pump();

    expect(find.text('Snipify'), findsWidgets);
    expect(find.text('Get Started'), findsOneWidget);
  });
}
