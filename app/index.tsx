import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  Pressable, 
  StyleSheet, 
  ActivityIndicator,
  StatusBar 
} from 'react-native';
import { useRouter } from 'expo-router';
import { getPosts } from '../services/api';
import { Colors, Spacing, Typography } from '../constants/Styles';
import { PlusCircle, ChevronRight, MessageSquare } from 'lucide-react-native';

export default function Index() {
  const router = useRouter();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllPosts();
  }, []);

  const getAllPosts = () => {
    setLoading(true);
    getPosts()
      .then((res) => {
        if (res.status === 200) {
          setPosts(res.data);
          console.log('Posts fetched:', res.data.length);
        } else {
          console.log("error fetching posts");
        }
      })
      .catch((err) => {
        console.log("error", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={Typography.h1}>Explore Posts</Text>
        <Pressable 
          style={styles.addButton}
          onPress={() => router.push('/addPost')}
        >
          <PlusCircle color={Colors.white} size={24} />
          <Text style={styles.addButtonText}>Add New Post</Text>
        </Pressable>
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {posts.map((post) => (
            <Pressable
              key={post.id}
              style={({ pressed }) => [
                styles.postCard,
                pressed && styles.postCardPressed
              ]}
              onPress={() => router.push({
                pathname: "/postDetail",
                params: { 
                  id: post.id.toString(), 
                  userId: post.userId.toString() 
                }
              })}
            >
              <View style={styles.cardHeader}>
                <View style={styles.postNumberBadge}>
                  <Text style={styles.postNumberText}>{post.id}</Text>
                </View>
                <ChevronRight color={Colors.textMuted} size={20} />
              </View>
              
              <Text style={styles.postTitle} numberOfLines={2}>
                {post.title}
              </Text>
              
              <Text style={styles.postBody} numberOfLines={3}>
                {post.body}
              </Text>

              <View style={styles.cardFooter}>
                <View style={styles.metaItem}>
                  <MessageSquare color={Colors.textMuted} size={16} />
                  <Text style={styles.metaText}>Click to see details</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: 60,
  },
  header: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 12,
    alignItems: 'center',
    gap: Spacing.sm,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonText: {
    color: Colors.white,
    fontWeight: 'bold',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  postCard: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  postCardPressed: {
    backgroundColor: Colors.border,
    transform: [{ scale: 0.98 }],
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  postNumberBadge: {
    backgroundColor: Colors.primary + '20', // Transparent overlay
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  postNumberText: {
    color: Colors.primary,
    fontWeight: 'bold',
    fontSize: 12,
  },
  postTitle: {
    ...Typography.subtitle,
    marginBottom: Spacing.xs,
    lineHeight: 24,
  },
  postBody: {
    ...Typography.caption,
    lineHeight: 20,
    color: Colors.textMuted,
  },
  cardFooter: {
    marginTop: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  metaText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
});
