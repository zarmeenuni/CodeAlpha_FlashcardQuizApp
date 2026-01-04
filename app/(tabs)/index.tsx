import React, { useState } from "react";
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const [cards, setCards] = useState([
    {
      id: 1,
      question: "What is React Native?",
      answer: "A framework to build mobile apps using JavaScript.",
    },
    {
      id: 2,
      question: "What is Expo?",
      answer: "A tool that makes React Native development easier.",
    },
  ]);

  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const nextCard = () => {
    setShowAnswer(false);
    setIndex((index + 1) % cards.length);
  };

  const prevCard = () => {
    setShowAnswer(false);
    setIndex((index - 1 + cards.length) % cards.length);
  };

  const saveCard = () => {
    if (!question || !answer) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    if (editId) {
      setCards(
        cards.map((card) =>
          card.id === editId ? { ...card, question, answer } : card
        )
      );
    } else {
      setCards([
        ...cards,
        { id: Date.now(), question, answer },
      ]);
    }

    setQuestion("");
    setAnswer("");
    setEditId(null);
    setModalVisible(false);
  };

  const editCard = () => {
    const card = cards[index];
    setQuestion(card.question);
    setAnswer(card.answer);
    setEditId(card.id);
    setModalVisible(true);
  };

  const deleteCard = () => {
    Alert.alert("Delete", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: () => {
          const updated = cards.filter((_, i) => i !== index);
          setCards(updated);
          setIndex(0);
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Flashcard Quiz App</Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>
          {showAnswer
            ? cards[index].answer
            : cards[index].question}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => setShowAnswer(!showAnswer)}
      >
        <Text style={styles.btnText}>Show Answer</Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <TouchableOpacity style={styles.smallBtn} onPress={prevCard}>
          <Text style={styles.btnText}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.smallBtn} onPress={nextCard}>
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.editBtn} onPress={editCard}>
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={deleteCard}>
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.btnText}>Add Flashcard</Text>
      </TouchableOpacity>

      {/* ADD / EDIT MODAL */}
      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modal}>
          <TextInput
            placeholder="Enter Question"
            style={styles.input}
            value={question}
            onChangeText={setQuestion}
          />
          <TextInput
            placeholder="Enter Answer"
            style={styles.input}
            value={answer}
            onChangeText={setAnswer}
          />

          <TouchableOpacity style={styles.btn} onPress={saveCard}>
            <Text style={styles.btnText}>Save</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setModalVisible(false)}>
            <Text style={{ marginTop: 15, textAlign: "center" }}>
              Cancel
            </Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    padding: 30,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
  },
  cardText: {
    fontSize: 18,
    textAlign: "center",
  },
  btn: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 5,
    marginTop: 15,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  smallBtn: {
    backgroundColor: "#2196F3",
    padding: 10,
    width: "45%",
    borderRadius: 5,
  },
  editBtn: {
    backgroundColor: "#FF9800",
    padding: 10,
    width: "45%",
    borderRadius: 5,
  },
  deleteBtn: {
    backgroundColor: "#F44336",
    padding: 10,
    width: "45%",
    borderRadius: 5,
  },
  addBtn: {
    backgroundColor: "#673AB7",
    padding: 12,
    borderRadius: 5,
    marginTop: 20,
  },
  modal: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
