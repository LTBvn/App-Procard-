// App.js
import React, { useState } from "react";
import {SafeAreaView,ScrollView,View, Text,Image,TextInput,TouchableOpacity,StyleSheet,} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function App() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Lê Tuấn Anh",
    title: "Frontend Developer",
    email: "letuananh662003@gmail.com",
    phone: "+84 365660510",
    location: "Hồ Chí Minh, Việt Nam",
    bio: "https://www.facebook.com/tuan.anh.511881/.",
    // use a simple public avatar url (facebook url có thể bị private)
    //avatar: "D:\New folder\appprocard\assets\anh_dai_dien_300x300.jpg",
  });
  const [editForm, setEditForm] = useState(profile);

  const handleSave = () => {
    setProfile(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm(profile);
    setIsEditing(false);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f3f4f6" }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.header}>
            {!isEditing ? (
              <TouchableOpacity
                onPress={() => setIsEditing(true)}
                style={styles.editBtn}
              >
                <Ionicons name="create-outline" size={20} color="#fff" />
              </TouchableOpacity>
            ) : (
              <View style={styles.actionRow}>
                <TouchableOpacity
                  onPress={handleSave}
                  style={[styles.actionBtn, { backgroundColor: "green", marginRight: 8 }]}
                >
                  <Ionicons name="save-outline" size={20} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleCancel}
                  style={[styles.actionBtn, { backgroundColor: "red" }]}
                >
                  <Ionicons name="close-outline" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            )}
          </View>

           <View style={styles.avatarWrapper}>
            <Image source={require("./assets/anh_dai_dien_300x300.jpg")} style={styles.avatar} />
          </View>
          <View style={styles.content}>
            {!isEditing ? (
              <>
                <Text style={styles.name}>{profile.name}</Text>
                <Text style={styles.title}>{profile.title}</Text>
                <Text style={styles.bio}>{profile.bio}</Text>

                <View style={styles.infoRow}>
                  <Ionicons name="mail-outline" size={18} color="#6b21a8" />
                  <Text style={styles.info}>{profile.email}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="call-outline" size={18} color="#6b21a8" />
                  <Text style={styles.info}>{profile.phone}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="location-outline" size={18} color="#6b21a8" />
                  <Text style={styles.info}>{profile.location}</Text>
                </View>
              </>
            ) : (
              <>
                <TextInput
                  style={styles.input}
                  value={editForm.name}
                  onChangeText={(t) => setEditForm({ ...editForm, name: t })}
                  placeholder="Họ tên"
                />
                <TextInput
                  style={styles.input}
                  value={editForm.title}
                  onChangeText={(t) => setEditForm({ ...editForm, title: t })}
                  placeholder="Chức danh"
                />
                <TextInput
                  style={[styles.input, { height: 80 }]}
                  value={editForm.bio}
                  multiline
                  onChangeText={(t) => setEditForm({ ...editForm, bio: t })}
                  placeholder="Giới thiệu"
                />
                <TextInput
                  style={styles.input}
                  value={editForm.email}
                  onChangeText={(t) => setEditForm({ ...editForm, email: t })}
                  placeholder="Email"
                />
                <TextInput
                  style={styles.input}
                  value={editForm.phone}
                  onChangeText={(t) => setEditForm({ ...editForm, phone: t })}
                  placeholder="Số điện thoại"
                />
                <TextInput
                  style={styles.input}
                  value={editForm.location}
                  onChangeText={(t) => setEditForm({ ...editForm, location: t })}
                  placeholder="Địa chỉ"
                />
              </>
            )}
          </View>
        </View>

        <Text style={styles.footer}>Profile Card App - Day 7 Challenge</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    width: "100%",
    maxWidth: 380,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    overflow: "hidden",
  },
  header: {
    height: 100,
    backgroundColor: "#7c3aed",
    justifyContent: "flex-start",
    alignItems: "flex-end",
    padding: 10,
  },
  editBtn: {
    backgroundColor: "rgba(255,255,255,0.25)",
    padding: 8,
    borderRadius: 20,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionBtn: {
    padding: 8,
    borderRadius: 20,
  },
  avatarWrapper: {
    alignItems: "center",
    marginTop: -50,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#fff",
  },
  content: {
    padding: 20,
    alignItems: "center",
  },
  name: { fontSize: 22, fontWeight: "700", color: "#111827" },
  title: { fontSize: 16, color: "#6b21a8", marginVertical: 6 },
  bio: { textAlign: "center", color: "#374151", marginBottom: 12 },
  infoRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  info: { marginLeft: 8, color: "#374151" },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  footer: { marginTop: 20, color: "#6b7280", fontSize: 12 },
});
