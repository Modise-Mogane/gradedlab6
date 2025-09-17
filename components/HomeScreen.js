import React, { useEffect, useState } from "react";
import { View, TextInput, Button, FlatList } from "react-native";
import { addTask, getTasks, deleteTask } from "../services/taskService";
import TaskItem from "./TaskItem";

export default function HomeScreen() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const fetchTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = async () => {
    if (input.trim()) {
      await addTask(input);
      setInput("");
      fetchTasks();
    }
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput
        value={input}
        onChangeText={setInput}
        placeholder="Add task"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          marginBottom: 8,
          padding: 8,
          borderRadius: 6,
        }}
      />
      <Button title="Add" onPress={handleAdd} />
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onDelete={() => handleDelete(item.id)} />
        )}
      />
    </View>
  );
}
