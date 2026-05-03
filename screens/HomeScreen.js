import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc
} from "firebase/firestore";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { db } from "../firebaseConfig";

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const tasksRef = collection(db, "tasks");

const loadTasks = useCallback(async () => {
  try {
    setLoading(true);
    const data = await getDocs(tasksRef);
    setTasks(data.docs.map(doc => ({ ...doc.data(), id: doc.id })));
  } catch (error) {
    alert("Error cargando tareas", error);
  } finally {
    setLoading(false);
  }
}, [tasksRef]);


useEffect(() => {
  loadTasks();
}, [loadTasks]);


    
  const addTask = async () => {
    console.log("CLICK agregar");
  
    if (!task.trim()) {
      alert("Escribe una tarea");
      return;
    }
  
    try {
      await addDoc(tasksRef, {
        title: task,
        completed: false
      });
      setTask("");
      loadTasks();
    } catch (error) {
      console.log("ERROR:", error);
      alert(error.message);
    }
  };
  

  const deleteTask = async (id) => {
    try {
      await deleteDoc(doc(db, "tasks", id));
      loadTasks();
    } catch (error) {
      alert("Error al eliminar tarea", error);
    }
  };

  const toggleTask = async (item) => {
    try {
      await updateDoc(doc(db, "tasks", item.id), {
        completed: !item.completed
      });
      loadTasks();
    } catch (error) {
      alert("Error al actualizar tarea", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis tareas</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Nueva tarea"
          value={task}
          onChangeText={setTask}
          style={styles.input}
        />
        <Button title="Agregar" onPress={addTask} />
      </View>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.empty}>No hay tareas</Text>
          }
          renderItem={({ item }) => (
            <View style={styles.taskItem}>
              <TouchableOpacity onPress={() => toggleTask(item)}>
                <Text
                  style={[
                    styles.taskText,
                    item.completed && styles.completed
                  ]}
                >
                  {item.title}
                </Text>
              </TouchableOpacity>

              <Button
                title="Eliminar"
                onPress={() => deleteTask(item.id)}
              />
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff"
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center"
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 15,
    gap: 10
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#333",
    padding: 10,
    borderRadius: 8
  },
  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#eee"
  },
  taskText: {
    fontSize: 16
  },
  completed: {
    textDecorationLine: "line-through",
    color: "gray"
  },
  empty: {
    textAlign: "center",
    marginTop: 20,
    color: "gray"
  }
});
