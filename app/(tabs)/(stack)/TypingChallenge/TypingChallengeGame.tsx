import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { useState, useRef } from "react";
import { GameTimer } from "@/components/GameTimer";

const sentences = [
    "The cat in the hat.",
    "The quick brown fox jumps over the lazy dog.",
    "Frontend in React Native.",
    "TypeScript and Java are great.",
    "Practice makes perfect.",
];

export default function TypingChallengeGame() {
    const [gameStarted, setGameStarted] = useState(false);
    const [currentSentence, setCurrentSentence] = useState(0);
    const [userInput, setUserInput] = useState("");
    const [startTime, setStartTime] = useState(0);
    const [results, setResults] = useState([]);
    
    const startGame = () => {
        setGameStarted(true);
        setCurrentSentence(0);
        setUserInput("");
        setResults([]);
        setStartTime(Date.now());
    };
    
    const calculateAccuracy = (original, typed) => {
        let correct = 0;
        const minLength = Math.min(original.length, typed.length);
        
        for (let i = 0; i < minLength; i++) {
            if (original[i] === typed[i]) {
                correct++;
            }
        }
        
        return (correct / original.length) * 100;
    };
    
    const handleSubmit = () => {
        const timeTaken = (Date.now() - startTime) / 1000; // seconds
        const sentence = sentences[currentSentence];
        const accuracy = calculateAccuracy(sentence, userInput);
        const wpm = (userInput.split(' ').length / timeTaken) * 60;
        
        setResults(prev => [...prev, {
            sentence: sentence,
            typed: userInput,
            accuracy: accuracy,
            timeTaken: timeTaken,
            wpm: wpm,
        }]);
        
        if (currentSentence < sentences.length - 1) {
            setCurrentSentence(prev => prev + 1);
            setUserInput("");
            setStartTime(Date.now());
        } else {
            handleGameEnd();
        }
    };
    
    const handleGameEnd = () => {
        const avgAccuracy = results.reduce((sum, r) => sum + r.accuracy, 0) / results.length;
        const avgWPM = results.reduce((sum, r) => sum + r.wpm, 0) / results.length;
        
        alert(
            `Game Over!\n\n` +
            `Sentences: ${results.length+1}\n` +
            `Avg Accuracy: ${avgAccuracy.toFixed(1)}%\n` +
            `Avg WPM: ${avgWPM.toFixed(1)}`
        );
        
        setGameStarted(false);
    };

    return (
        <View style={styles.container}>
            {!gameStarted ? (
                <TouchableOpacity style={styles.button} onPress={startGame}>
                    <Text style={styles.buttonText}>Start Typing Game</Text>
                </TouchableOpacity>
            ) : (
                <>
                    <Text style={styles.progressText}>
                        Sentence {currentSentence + 1} of {sentences.length}
                    </Text>
                    
                    <View style={styles.sentenceBox}>
                        <Text style={styles.sentence}>
                            {sentences[currentSentence]}
                        </Text>
                    </View>
                    
                    <TextInput
                        style={styles.input}
                        value={userInput}
                        onChangeText={setUserInput}
                        placeholder="Type here..."
                        autoFocus
                        multiline={false}
                    />
                    
                    <TouchableOpacity 
                        style={styles.submitButton}
                        onPress={handleSubmit}
                    >
                        <Text style={styles.submitButtonText}>Submit</Text>
                    </TouchableOpacity>
                    
                    <GameTimer time={30} onTimeUp={handleGameEnd} />
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    button: {
        backgroundColor: "#007AFF",
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 10,
    },
    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
    progressText: {
        fontSize: 16,
        marginBottom: 20,
        color: "#666",
    },
    sentenceBox: {
        backgroundColor: "#F5F5F5",
        padding: 20,
        borderRadius: 10,
        marginBottom: 30,
        width: "100%",
    },
    sentence: {
        fontSize: 24,
        textAlign: "center",
        fontWeight: "600",
    },
    input: {
        width: "100%",
        borderWidth: 2,
        borderColor: "#007AFF",
        borderRadius: 10,
        padding: 15,
        fontSize: 18,
        marginBottom: 20,
    },
    submitButton: {
        backgroundColor: "#28C76F",
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 10,
    },
    submitButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});