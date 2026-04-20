import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Pressable, 
  StyleSheet, 
  ActivityIndicator, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { postData } from '../services/api';
import { Colors, Spacing, Typography } from '../constants/Styles';
import { ArrowLeft, Send, X, Type, AlignLeft } from 'lucide-react-native';

export default function AddPost() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    console.log('--- HANDLE SUBMIT TRIGGERED ---');
    if (!title.trim() || !body.trim()) {
      const msg = 'Please fill in all fields.';
      Platform.OS === 'web' ? alert(msg) : Alert.alert('Error', msg);
      return;
    }

    setLoading(true);
    try {
      const data = {
        title: title.trim(),
        body: body.trim(),
        userId: 1, 
      };

      console.log('Sending data to API:', data);
      const res = await postData(data);
      console.log('API Response:', res.status, res.data);
      
      if (res.status === 201 || res.status === 200) {
        const msg = 'Post shared successfully! ✨';
        if (Platform.OS === 'web') {
          alert(msg);
          router.back();
        } else {
          Alert.alert('Success', msg, [{ text: 'Awesome', onPress: () => router.back() }]);
        }
      } else {
        const msg = 'Failed to share post.';
        Platform.OS === 'web' ? alert(msg) : Alert.alert('Error', msg);
      }
    } catch (error: any) {
      console.log('Submission error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'An error occurred while submitting.';
      const msg = `Failed to submit: ${errorMessage}`;
      Platform.OS === 'web' ? alert(msg) : Alert.alert('Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <Pressable 
          style={({ pressed }) => [styles.backButton, pressed && { opacity: 0.7 }]}
          onPress={() => router.back()}
        >
          <ArrowLeft color={Colors.white} size={24} />
        </Pressable>
        <Text style={styles.headerTitle}>Create New Post</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.formCard}>
          <Text style={styles.label}>Title</Text>
          <View style={styles.inputContainer}>
            <Type color={Colors.primary} size={18} />
            <TextInput
              style={styles.input}
              placeholder="Give your post a title..."
              placeholderTextColor={Colors.textMuted}
              value={title}
              onChangeText={setTitle}
            />
          </View>

          <Text style={styles.label}>Content</Text>
          <View style={[styles.inputContainer, styles.textAreaContainer]}>
            <AlignLeft color={Colors.primary} size={18} style={styles.textAreaIcon} />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="What would you like to share?"
              placeholderTextColor={Colors.textMuted}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              value={body}
              onChangeText={setBody}
            />
          </View>

          <View style={styles.buttonContainer}>
            {/* Creative Submit Button with Gradient */}
            <Pressable 
              onPress={handleSubmit}
              disabled={loading}
              style={({ pressed }) => [
                styles.submitButtonWrapper,
                pressed && { transform: [{ scale: 0.96 }] }
              ]}
            >
              <LinearGradient
                colors={['#6366f1', '#8b5cf6', '#d946ef']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientButton}
                pointerEvents="none"
              >
                {loading ? (
                  <ActivityIndicator color={Colors.white} size="small" />
                ) : (
                  <>
                    <Send color={Colors.white} size={20} />
                    <Text style={styles.submitButtonText}>Submit Post</Text>
                  </>
                )}
              </LinearGradient>
            </Pressable>

            {/* Creative Cancel Button with Glass-like effect */}
            <Pressable 
              style={({ pressed }) => [
                styles.cancelButton,
                pressed && { backgroundColor: Colors.border + '80' }
              ]}
              onPress={() => router.back()}
              disabled={loading}
            >
              <X color={Colors.textMuted} size={18} />
              <Text style={styles.cancelButtonText}>Discard</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>
            Public posts are visible to everyone in the community.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    ...Typography.subtitle,
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  backButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: Colors.border,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  formCard: {
    backgroundColor: Colors.card,
    borderRadius: 24,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  label: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontWeight: 'bold',
    marginBottom: Spacing.xs,
    marginLeft: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 16,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.xl,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: Spacing.sm,
    color: Colors.text,
    fontSize: 16,
  },
  textAreaContainer: {
    alignItems: 'flex-start',
    paddingTop: 14,
  },
  textArea: {
    height: 150,
    textAlignVertical: 'top',
  },
  textAreaIcon: {
    marginTop: 2,
  },
  buttonContainer: {
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
  submitButtonWrapper: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 8,
  },
  gradientButton: {
    flexDirection: 'row',
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  submitButtonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: Colors.white,
    letterSpacing: 0.5,
  },
  cancelButton: {
    flexDirection: 'row',
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: 'transparent',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  footerInfo: {
    marginTop: Spacing.xl,
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  footerText: {
    ...Typography.caption,
    textAlign: 'center',
    color: Colors.textMuted,
    lineHeight: 20,
    opacity: 0.7,
  },
});

