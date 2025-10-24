import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import TaskForm from '../components/TaskForm';

export default function AddTaskScreen({ route, navigation }) {
  const { tasks, setTasks } = route.params;

  const addTask = (title) => {
    const newTask = { id: Date.now(), title, completed: false };
    setTasks([...tasks, newTask]); // ajoute au state
    navigation.goBack();            // retourne à HomeScreen
  };

  return (
    <View style={styles.container}>
      <TaskForm onSubmit={addTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
});
