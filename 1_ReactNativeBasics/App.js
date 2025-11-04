// App.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Modal,
  TextInput,
  Button,
  TouchableOpacity,
  Image,
  StatusBar,
} from "react-native";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [enteredText, setEnteredText] = useState("");

  const addTodo = () => {
    const text = enteredText.trim();
    if (!text) return;
    setTodos((current) => [{ id: Date.now().toString(), text }, ...current]);
    setEnteredText("");
    setModalVisible(false);
  };

  const deleteTodo = (id) => {
    setTodos((current) => current.filter((item) => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Picture of OU campus */}
      <View style={styles.header}>
        <Image
          source={require("./assets/OU.jpg")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>OU To-Do List</Text>
      </View>

      {/* Add button */}
      <View style={styles.addButtonRow}>
        <TouchableOpacity
          style={styles.addSquare}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.addSquareText}>Add a Task</Text>
        </TouchableOpacity>
      </View>

      {/* To-Do list */}
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <Text style={styles.todoText}>{item.text}</Text>
            <TouchableOpacity onPress={() => deleteTodo(item.id)}>
              <Text style={styles.trashIcon}>X</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Modal for adding a task */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add a To-Do</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter task…"
              placeholderTextColor="#aaa"
              value={enteredText}
              onChangeText={setEnteredText}
            />
            <View style={styles.modalButtons}>
              <View style={styles.buttonWrap}>
                <Button
                  title="Cancel"
                  color="#888"
                  onPress={() => {
                    setEnteredText("");
                    setModalVisible(false);
                  }}
                />
              </View>
              <View style={styles.buttonWrap}>
                <Button title="Add" color="#841617" onPress={addTodo} />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// OU colors: crimson #841617, light background #FDF9F2
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#841617",
    paddingTop: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#FDF9F2",
  },
  logo: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  title: {
    color: "#FDF9F2",
    fontSize: 24,
    fontWeight: "bold",
  },
  addButtonRow: {
    marginTop: 16,
    alignItems: "center",
  },
  addSquare: {
    width: 200,
    height: 100,
    borderRadius: 12,
    backgroundColor: "#FDF9F2",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
  addSquareText: {
    fontSize: 32,
    color: "#841617",
    fontWeight: "bold",
  },
  addLabel: {
    marginTop: 4,
    color: "#FDF9F2",
    fontSize: 14,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  todoItem: {
    backgroundColor: "#FDF9F2",
    borderRadius: 10,
    padding: 12,
    marginVertical: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  todoText: {
    fontSize: 16,
    color: "#222",
    fontWeight: "500",
  },
  trashIcon: {
    fontSize: 20,
    color: "#841617",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "85%",
    backgroundColor: "#FDF9F2",
    borderRadius: 12,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#841617",
    marginBottom: 12,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 16,
    backgroundColor: "#fff",
    color: "#000",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  buttonWrap: {
    flex: 1,
    marginHorizontal: 4,
  },
});
