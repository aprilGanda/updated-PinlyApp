import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
 ActivityIndicator,
 Alert,
 KeyboardAvoidingView,
 Platform,
 Pressable,
 StyleSheet,
 Text,
 TextInput,
 TouchableOpacity,
 View,
} from "react-native";
import { resetPassword } from "../lib/storage";

export default function ForgotPasswordScreen() {
 const [email, setEmail] = useState("");
 const [loading, setLoading] = useState(false);
 const [emailSent, setEmailSent] = useState(false);

 const [showTokenInput, setShowTokenInput] = useState(false);
 const [resetScreen, setResetScreen] = useState(false);

 async function handleResetPassword() {
  if (!email) {
   Alert.alert("Error", "Please enter your email address");
   return;
  }

  setLoading(true);

  const tempPassword = Math.random().toString(36).slice(-8);

  const {error} = await resetPassword(email, tempPassword);

  setLoading(false);

  if (error) {
   Alert.alert("Error", error);
  } else {
   setEmailSent(true);
   Alert.alert(
    "Password Reset",
    `Your password has been reset to: ${tempPassword}\n\nPlease log in and change your password.`,
    [{text: "OK"}],
   );
  }
 }

 function navigateToManualReset() {
  router.push({
   pathname: "/reset-password",
   params: {email: email},
  });
 }

 return (
  <Pressable style={styles.container}>
   <KeyboardAvoidingView
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    style={styles.keyboardView}
   >
    <View style={styles.content}>
     {}
     <View style={styles.iconContainer}>
      <Ionicons name="lock-closed-outline" size={60} color="#3a5a40" />
     </View>

     {}
     <Text style={styles.title}>Forgot Password?</Text>

     {}
     <Text style={styles.subtitle}>
      Enter your email address and we'll send you a link to reset your password.
     </Text>

     {}
     {emailSent && (
      <View style={styles.successContainer}>
       <Ionicons name="checkmark-circle" size={20} color="#3a5a40" />
       <Text style={styles.successText}>
        Reset link sent! Check your inbox.
       </Text>
      </View>
     )}

     {}
     <View style={styles.inputContainer}>
      <Ionicons
       name="mail-outline"
       size={20}
       color="#888"
       style={styles.inputIcon}
      />
      <TextInput
       style={styles.input}
       placeholder="Email address"
       placeholderTextColor="#999"
       value={email}
       onChangeText={setEmail}
       keyboardType="email-address"
       autoCapitalize="none"
       autoCorrect={false}
      />
     </View>

     {}
     <TouchableOpacity
      style={[styles.resetButton, loading && styles.buttonDisabled]}
      onPress={handleResetPassword}
      activeOpacity={0.8}
      disabled={loading}
     >
      {loading ? (
       <ActivityIndicator color="#fefae0" />
      ) : (
       <Text style={styles.resetButtonText}>Send Reset Link</Text>
      )}
     </TouchableOpacity>

     {}
     {emailSent && (
      <TouchableOpacity
       style={styles.resendButton}
       onPress={handleResetPassword}
       disabled={loading}
      >
       <Text style={styles.resendText}>
        Didn't receive the email? <Text style={styles.resendLink}>Resend</Text>
       </Text>
      </TouchableOpacity>
     )}

     {}
     {/* {showTokenInput && (
      <TouchableOpacity
       style={styles.manualResetButton}
       onPress={navigateToManualReset}
      >
       <Text style={styles.manualResetText}>
        🔧 Testing in Expo Go? Tap here to reset manually
       </Text>
      </TouchableOpacity>
     )} */}

     {}
     <TouchableOpacity
      style={styles.backToLoginButton}
      onPress={() => router.back()}
     >
      <Ionicons name="arrow-back" size={16} color="#3a5a40" />
      <Text style={styles.backToLoginText}>Back to Log In</Text>
     </TouchableOpacity>
    </View>
   </KeyboardAvoidingView>
  </Pressable>
 );
}

const styles = StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: "#fefae0",
 },
 keyboardView: {
  flex: 1,
  justifyContent: "center",
 },
 content: {
  paddingHorizontal: 30,
  paddingTop: 20,
 },

 backButton: {
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: "#FFFFFF",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: 30,
  shadowColor: "#000",
  shadowOffset: {width: 0, height: 1},
  shadowOpacity: 0.1,
  shadowRadius: 2,
  elevation: 2,
 },

 iconContainer: {
  width: 100,
  height: 100,
  borderRadius: 50,
  backgroundColor: "rgba(58, 90, 64, 0.1)",
  justifyContent: "center",
  alignItems: "center",
  alignSelf: "center",
  marginBottom: 30,
 },

 title: {
  fontSize: 28,
  fontWeight: "700",
  color: "#3a5a40",
  textAlign: "center",
  marginBottom: 12,
 },
 subtitle: {
  fontSize: 15,
  color: "#666",
  textAlign: "center",
  lineHeight: 22,
  marginBottom: 30,
  paddingHorizontal: 10,
 },

 successContainer: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "rgba(58, 90, 64, 0.1)",
  borderRadius: 12,
  padding: 14,
  marginBottom: 24,
  gap: 8,
 },
 successText: {
  fontSize: 14,
  color: "#3a5a40",
  fontWeight: "500",
 },

 inputContainer: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#FFFFFF",
  borderRadius: 12,
  paddingHorizontal: 16,
  marginBottom: 24,
  borderWidth: 1,
  borderColor: "#E0E0E0",
  height: 52,
 },
 inputIcon: {
  marginRight: 12,
 },
 input: {
  flex: 1,
  fontSize: 16,
  color: "#333",
 },

 resetButton: {
  backgroundColor: "#3a5a40",
  padding: 16,
  borderRadius: 12,
  alignItems: "center",
  shadowColor: "#000",
  shadowOffset: {width: 0, height: 2},
  shadowOpacity: 0.15,
  shadowRadius: 4,
  elevation: 3,
 },
 resetButtonText: {
  fontSize: 18,
  fontWeight: "600",
  color: "#fefae0",
  letterSpacing: 0.5,
 },
 buttonDisabled: {
  opacity: 0.7,
 },

 resendButton: {
  alignItems: "center",
  marginTop: 20,
 },
 resendText: {
  fontSize: 14,
  color: "#666",
 },
 resendLink: {
  color: "#3a5a40",
  fontWeight: "600",
 },

 manualResetButton: {
  backgroundColor: "rgba(58, 90, 64, 0.1)",
  padding: 16,
  borderRadius: 12,
  alignItems: "center",
  marginTop: 16,
  borderWidth: 1,
  borderColor: "rgba(58, 90, 64, 0.3)",
  borderStyle: "dashed",
 },
 manualResetText: {
  fontSize: 14,
  color: "#3a5a40",
  fontWeight: "500",
 },

 backToLoginButton: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  marginTop: 40,
  gap: 6,
 },
 backToLoginText: {
  fontSize: 15,
  color: "#3a5a40",
  fontWeight: "500",
 },
});
