import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { Pressable, FlatList, StyleSheet, Text, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Task } from './types/Task'
import { PaperProvider } from 'react-native-paper'
import AppBar from './components/AppBar'
import Row from './components/Row'
import { useTodos } from './hooks/useTodos'

export default function App() {
  const [input, setInput] = useState<string>("")
  
  const { tasks, addTask, deleteTask, toggleTask } = useTodos()
  
  const handleAddTask = () => {
    if (!input.trim()) return

    addTask(input)
    setInput('')
  }

  return (
    <PaperProvider>
      <SafeAreaView style={styles.container}>
        <AppBar />
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder='Add new task...'
            onSubmitEditing={handleAddTask}
          />
          <Pressable
            style={[styles.button]}
            onPress={handleAddTask}>
            <Text style={styles.textStyle}>Add</Text>
          </Pressable>
        </View>
        <FlatList<Task>
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Row item={item} onDelete={deleteTask} onToggle={toggleTask} />
          )}
        />
        <StatusBar style="auto" />
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
    marginBottom: 6,
  },
  input: {
    flex: 1,
    borderColor: '#105b3c',
    borderWidth: 1.5,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  button: {
    marginLeft: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#105b3c',
    borderRadius: 8,
  },
  textStyle: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
