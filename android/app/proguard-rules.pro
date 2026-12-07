# Add project specific ProGuard rules here.
# You can control the set of applied configuration files using the
# proguardFiles setting in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# If your project uses WebView with JS, uncomment the following
# and specify the fully qualified class name to the JavaScript interface
# class:
#-keepclassmembers class fqcn.of.javascript.interface.for.webview {
#   public *;
#}

# Uncomment this to preserve the line number information for
# debugging stack traces.
#-keepattributes SourceFile,LineNumberTable

# If you keep the line number information, uncomment this to
# hide the original source file name.
#-renamesourcefileattribute SourceFile

# ---- EVANS: login só com e-mail e Google ----
# O plugin de login traz suporte opcional a Facebook e Google Play Games, que o app não usa.
# Sem estas linhas a compilação de publicação (R8) para com "Missing class com.facebook...".
-dontwarn com.facebook.**
-dontwarn com.google.android.gms.games.**
# Plugins nativos chamados pelo JavaScript (por reflexão): manter as classes inteiras
-keep class io.capawesome.capacitorjs.plugins.** { *; }
-keep class ee.forgr.nativepurchases.** { *; }
-keep class com.getcapacitor.community.** { *; }
# WorkManager usa um banco Room criado por reflexão: sem isto o app fecha ao abrir
# ("Failed to create an instance of androidx.work.impl.WorkDatabase").
-keep class * extends androidx.room.RoomDatabase { <init>(); }
-keep class androidx.work.impl.WorkDatabase_Impl { *; }
-keep class androidx.work.** { *; }
-keep class androidx.startup.** { *; }

# RAQUEL (MediaPipe LLM Inference): as bibliotecas nativas chamam estas classes por reflexão
-keep class com.google.mediapipe.** { *; }
-keep class com.google.protobuf.** { *; }
-keep class com.evangelistapsilva.evans.RaquelPlugin { *; }
-dontwarn com.google.mediapipe.**
-dontwarn com.google.protobuf.**
-dontwarn com.google.auto.value.**
-dontwarn javax.annotation.**
