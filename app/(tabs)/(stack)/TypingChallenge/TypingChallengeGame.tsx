import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import GameHeader from "@/components/GameHeader";
import { GameTimer } from "@/components/GameTimer";
import { router, useRouter } from "expo-router";
import GameResult from "../gameresult";


interface GameResult {
    prompt: string;
    userInput: string;
    timeTaken: number; // Placeholder for time taken
    accuracy?: number; // Optional accuracy property
}

export default function TypingChallengeGame() {

    const prompts = [
        "Accuracy is more important than speed—slow down and focus.",
        "Punctuation matters: commas, periods, semicolons—they all count!",
        "Every great developer was once a beginner who didn’t quit.",
        "Debugging is like being the detective in a crime movie where you are also the murderer.",
        "Typing tests are best done with good posture and steady hands.",
        "The rain in Spain stays mainly in the plain, or so they say.",
        "She sells seashells by the seashore—try saying that five times fast.",
        "Typing is a skill that improves only through consistent practice.",
        "In 2025, technology continues to evolve at an astonishing pace.",
        "“Stay hungry, stay foolish.” – Steve Jobs",
        "To be or not to be, that is the question.",
        "A quick movement of the enemy will jeopardize six gunboats.",
        "Pack my box with five dozen liquor jugs.",
        "When zombies arrive, quickly fax Judge Pat.",
        "Grumpy wizards make toxic brew for the evil queen and jack.",
        "It’s not the daily increase but daily decrease. Hack away at the unessential.",
      ];
    const [prompt, setPrompt] = useState("");
    const [userInput, setUserInput] = useState("");
    const [isGameStarted, setIsGameStarted] = useState(false);
    const [results, setResults] = useState<GameResult[]>([]);
    const duration = 30; // Set the game duration in seconds

    useEffect(() => {
        // Randomly select a prompt from the array
        getRandomPrompt();
    }, []);

    const getRandomPrompt = () => {
        const randomIndex = Math.floor(Math.random() * prompts.length);
        setPrompt(prompts[randomIndex]);
    }

    const handleSubmit = () => {
        const newResult = {
            prompt: prompt, 
            userInput: userInput,
            timeTaken: 0 // Placeholder for time taken
        };
        setResults([...results, newResult]);
        setUserInput("")
        getRandomPrompt(); // Get a new prompt for the next round
        
    }

    const getAccuracy = (prompt: string, userInput: string) => {
        var correct = 0
        for (let i = 0; i < prompt.length; i++){
            if (prompt[i] === userInput[i]){
                correct += 1;
            }
        }
        return (correct / prompt.length) * 100; // Return accuracy as a percentage

    }

    const analyzeResults = () => {
        for (const result of results){
            const accuracy = getAccuracy(result.prompt, result.userInput);
            result.accuracy = accuracy; // Add accuracy to the result object
            console.log(`Prompt: ${result.prompt}, User Input: ${result.userInput}, Accuracy: ${accuracy}%`);
        }


    }

    const handleGameOver = () => {
        // Handle game over logic here, e.g., show results
        analyzeResults();
    
        // alert the results to the user for all prompts
        let resultString = "Game Over! Here are your results:\n\n";
        var count = 1;
        for (const result of results){
            resultString += `Prompt ${count}\nAccuracy: ${result.accuracy.toFixed(2)}%\n\n`;
            count+=1;
        }
        alert(resultString);
        setIsGameStarted(false); // Reset game state
        setUserInput(""); // Reset user input
        setResults([]); // Clear results
    };


    return (
        <View style={styles.screenContainer}>
            <GameHeader />
            { !isGameStarted && (
                <View style={styles.infoContainer}>
                    <TouchableOpacity style={styles.button} onPress={() => setIsGameStarted(true)}>
                        <Text style={{ color: "#fff" }}>Start Game</Text>
                    </TouchableOpacity>
                </View>
            )
            }
            { isGameStarted && (
                <View style={styles.gameContainer}>
                <Text style={styles.gamePrompt}>{prompt}</Text>
                <TextInput
                    style={styles.gameinput}
                    onChangeText={text => setUserInput(text)}
                    value={userInput}>      
                </TextInput>
                <TouchableOpacity onPress={handleSubmit} style={styles.button}>
                    <Text style={styles.buttonText}>Submit</Text>
                </TouchableOpacity>
                <GameTimer time={duration} onTimeUp={handleGameOver}></GameTimer>
                </View>
            )
            }
            
        </View>
    );
}

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        alignItems: "center",   
        backgroundColor: "#fff",
        padding: 20,
    },
    button:{
        backgroundColor: "#25D366",
        padding: 15,
        borderRadius: 25,
        marginBottom: 20,
        width: 150,
        alignItems: "center",
    },
    buttonText:{
        color: "#fff",
        fontSize: 18,
    },
    infoContainer:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    gameContainer:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    gamePrompt:{
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 60,
        textAlign: "center",

    },
    gameinput:{
        height: 40,
        width: 300,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 20,
        textAlign: "center",
    },
})