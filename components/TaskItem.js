import React, { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";
import { db } from "../firebase/config"; // see config below
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

export const addTask = async (task) => {
  await addDoc(collection(db, "tasks"), { text: task });
};

export const getTasks = async () => {
  const snapshot = await getDocs(collection(db, "tasks"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const deleteTask = async (id) => {
  await deleteDoc(doc(db, "tasks", id));
};

export default function TaskItem({ task, onDelete }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const tasksData = await getTasks();
      setTasks(tasksData);
    };

    fetchTasks();
  }, []);

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        margin: 8,
      }}
    >
      <Text>{task.text}</Text>
      <Button title="Delete" onPress={onDelete} />
    </View>
  );
}
