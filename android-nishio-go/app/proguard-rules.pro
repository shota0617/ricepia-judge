# JavascriptInterface は、縮小を入れたときも残す
-keepclassmembers class jp.ricepia.nishiogo.NishiogoBridge {
    @android.webkit.JavascriptInterface <methods>;
}
-keep class jp.ricepia.nishiogo.NishiogoBridge { *; }
