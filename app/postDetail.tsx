import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  ActivityIndicator, 
  Pressable 
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { getPostDetail, getUserDetail, getPostComments } from '../services/api';
import { Colors, Spacing, Typography } from '../constants/Styles';
import { ArrowLeft, User, Mail, MessageSquare, BookOpen, Clock } from 'lucide-react-native';

const Avatar = ({ name }: { name: string }) => {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  return (
    <View style={styles.avatar}>
      <Text style={styles.avatarText}>{initials}</Text>
    </View>
  );
};

export default function PostDetail() {
  const { id, userId } = useLocalSearchParams<{ id: string; userId: string }>();
  const router = useRouter();
  
  const [post, setPost] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id && userId) {
      loadData();
    }
  }, [id, userId]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [postRes, userRes, commentsRes] = await Promise.all([
        getPostDetail(Number(id)),
        getUserDetail(Number(userId)),
        getPostComments(Number(id))
      ]);

      if (postRes.status === 200) setPost(postRes.data);
      if (userRes.status === 200) setUser(userRes.data);
      if (commentsRes.status === 200) setComments(commentsRes.data);
    } catch (error) {
      console.log("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft color={Colors.white} size={24} />
        </Pressable>
        <Text style={styles.headerTitle}>Post Detail</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Post Content */}
        <View style={styles.postSection}>
          <Text style={styles.postTitle}>{post?.title}</Text>
          
          <View style={styles.metaRow}>
            <View style={styles.badge}>
              <Clock color={Colors.primary} size={14} />
              <Text style={styles.badgeText}>Just now</Text>
            </View>
            <View style={styles.badge}>
              <BookOpen color={Colors.secondary} size={14} />
              <Text style={styles.badgeText}>4 min read</Text>
            </View>
          </View>

          <Text style={styles.postBody}>{post?.body}</Text>
        </View>

        {/* Author Section */}
        <View style={styles.authorSection}>
          <View style={styles.sectionHeader}>
            <User color={Colors.textMuted} size={18} />
            <Text style={styles.sectionLabel}>Written By</Text>
          </View>
          <View style={styles.authorCard}>
            <View style={[styles.avatar, { backgroundColor: Colors.secondary }]}>
              <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={styles.authorInfo}>
              <Text style={styles.authorName}>{user?.name}</Text>
              <View style={styles.emailRow}>
                <Mail color={Colors.textMuted} size={12} />
                <Text style={styles.authorEmail}>{user?.email}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Comments Section */}
        <View style={styles.commentsSection}>
          <View style={styles.sectionHeader}>
            <MessageSquare color={Colors.textMuted} size={18} />
            <Text style={styles.sectionLabel}>Discussion ({comments.length})</Text>
          </View>
          
          {comments.map((comment) => (
            <View key={comment.id} style={styles.commentBubble}>
              <View style={styles.commentHeader}>
                <Avatar name={comment.name} />
                <View style={styles.commentMeta}>
                  <Text style={styles.commentName} numberOfLines={1}>{comment.name}</Text>
                  <Text style={styles.commentEmail}>{comment.email}</Text>
                </View>
              </View>
              <Text style={styles.commentBody}>{comment.body}</Text>
            </View>
          ))}

          {comments.length === 0 && (
            <View style={styles.emptyState}>
              <MessageSquare color={Colors.border} size={48} />
              <Text style={styles.emptyText}>Be the first to comment</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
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
    fontWeight: 'bold',
  },
  backButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: Colors.border,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  postSection: {
    padding: Spacing.lg,
    backgroundColor: Colors.card,
    marginBottom: Spacing.md,
  },
  postTitle: {
    ...Typography.h1,
    fontSize: 28,
    marginBottom: Spacing.md,
    lineHeight: 36,
  },
  metaRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.background,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  badgeText: {
    ...Typography.caption,
    fontSize: 12,
    color: Colors.textMuted,
  },
  postBody: {
    ...Typography.body,
    fontSize: 18,
    lineHeight: 28,
    color: Colors.text,
    opacity: 0.9,
  },
  authorSection: {
    padding: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  sectionLabel: {
    ...Typography.caption,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: Colors.textMuted,
  },
  authorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    padding: Spacing.md,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    ...Typography.body,
    fontWeight: 'bold',
    fontSize: 17,
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  authorEmail: {
    ...Typography.caption,
    fontSize: 13,
  },
  commentsSection: {
    padding: Spacing.lg,
  },
  commentBubble: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  commentMeta: {
    flex: 1,
  },
  commentName: {
    ...Typography.body,
    fontWeight: 'bold',
    fontSize: 14,
  },
  commentEmail: {
    ...Typography.caption,
    fontSize: 11,
    color: Colors.primary,
  },
  commentBody: {
    ...Typography.body,
    fontSize: 14,
    lineHeight: 22,
    color: Colors.text,
  },
  emptyState: {
    alignItems: 'center',
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  emptyText: {
    ...Typography.caption,
    fontSize: 16,
  },
});

