import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import TaskForm from '../components/TaskForm';

export default function EditTaskScreen({ route, navigation }) {
  const { task, tasks, setTasks } = route.params;
  const [title, setTitle] = useState(task.title);

  const editTask = (newTitle) => {
    const updatedTasks = tasks.map(t =>
      t.id === task.id ? { ...t, title: newTitle } : t
    );
    setTasks(updatedTasks);   // met à jour le state
    navigation.goBack();      // retourne à HomeScreen
  };

  return (
    <View style={styles.container}>
      <TaskForm onSubmit={editTask} initialValue={title} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
});
