import {View, StyleSheet, Text, TouchableOpacity, Pressable} from "react-native";
import { useRef, useState } from "react";
import StroopBrick from "@/components/StroopBrick";
import { GameTimer } from "@/components/GameTimer";

export default function ChoiceReactionGame(){

    const [gameStarted, setGameStarted] = useState(false); //to check the gamestate
    const [activeSquare, setActiveSquare] = useState(0); // currently highlighted square
    const [incorrectTaps, setIncorrectTaps] = useState(0); // total incorrect taps
    const [gridColors, setGridColors] = useState(["#D3D3D3", "#D3D3D3", "#D3D3D3", "#D3D3D3"]); // default colors for the grid
    const [blueActive, setBlueActive] = useState(0); // to record the blue start time
    const [redActive, setRedActive] = useState(0); // to record the red start time
    const redTimer = useRef(null); // to hold the red timer ( for how long square stays red)
    const nextTimer = useRef(null); // to hold the blue timer ( for how long square stays blue)
    const [reactionTimes, setReactionTimes] = useState([]); // to store reaction times for each round
    const [pressTime, setPressTime] = useState(0); // to store the press time for the current round

    const chooseBlue = () => {
        const newColors = ["#D3D3D3", "#D3D3D3", "#D3D3D3", "#D3D3D3"]; //reset the colors after previous round
        const activeIndex = Math.floor(Math.random() * 4); // selecting index of the square to be highlighted
        newColors[activeIndex] = "#0000FF"; 
        setGridColors(newColors);
        setActiveSquare(activeIndex)
        setBlueActive(Date.now()); // when blue starts
    }

    const chooseRed = () => {
        if (activeSquare === null) return;
        
        const newColors = ['#D3D3D3', '#D3D3D3', '#D3D3D3', '#D3D3D3'];
        newColors[activeSquare] = '#FF3B30'; // Red
        setGridColors(newColors);
        setRedActive(Date.now()); // when red starts
    };

    const handleSquaretap = (index) => {
        if (index === activeSquare && gridColors.includes('#0000FF')){ //if the square is active and blue, we calculate the reaction time and move to the next round
            const pressTime = Date.now()-blueActive; // calculate reaction time 1 (blue appears -> user presses)
            setPressTime(pressTime);
            console.log(`Reaction Time 1: ${pressTime}ms`); // log for debugging
            
            const waitTime = 2000 + Math.random() * 4000; //this is the wait time before square turns from blue to red (2-6 seconds)
            redTimer.current = setTimeout(() => {
                chooseRed();
            }, waitTime);
        }else if (gridColors.includes('#0000FF')) { // wrong square pressed (blue exists but user pressed different square)
            setIncorrectTaps(prev => prev + 1);
        }
    }

    const handleSquareRelease = (index) => {
        if (index === activeSquare && gridColors.includes('#FF3B30')) { // if the square is active and red
            const releaseTime = Date.now() - redActive; // calculate reaction time 2 (red appears -> user releases)
            console.log(`Reaction Time 2: ${releaseTime}ms`); // log for debugging
            
            // save the round data
            setReactionTimes(prev => [...prev, {
                reactionTime1: pressTime,
                reactionTime2: releaseTime,
            }]);
            
            setTimeout(() => { // wait 1 second before resetting
                setGridColors(['#D3D3D3', '#D3D3D3', '#D3D3D3', '#D3D3D3']); // reset all squares to gray
                setActiveSquare(null); // clear active square
                
                nextTimer.current = setTimeout(() => { // wait 2 seconds before starting next round
                    chooseBlue();
                }, 2000);
            }, 1000);
        }
    }

    const handleGameEnd = () => {
        // clear any pending timers
        if (redTimer.current) clearTimeout(redTimer.current);
        if (nextTimer.current) clearTimeout(nextTimer.current);
        
        // calculate and show statistics
        if (reactionTimes.length > 0) {
            const avgRT1 = reactionTimes.reduce((sum, r) => sum + r.reactionTime1, 0) / reactionTimes.length;
            const avgRT2 = reactionTimes.reduce((sum, r) => sum + r.reactionTime2, 0) / reactionTimes.length;
            
            alert(
                `Game Over!\n\n` +
                `Rounds Completed: ${reactionTimes.length}\n` +
                `Avg Reaction Time 1: ${Math.round(avgRT1)}ms\n` +
                `Avg Reaction Time 2: ${Math.round(avgRT2)}ms\n` +
                `Total Incorrect Taps: ${incorrectTaps}`
            );
        } else {
            alert("Game Over! No rounds completed.");
        }
        
        // reset game state
        setGameStarted(false);
        setReactionTimes([]);
        setIncorrectTaps(0);
        setGridColors(['#D3D3D3', '#D3D3D3', '#D3D3D3', '#D3D3D3']);
    };

    return (
        <View style={styles.container}>
            {!gameStarted ? (
                <TouchableOpacity 
                    style={styles.button}
                    onPress={() => {
                        setGameStarted(true);
                        setTimeout(() => {
                            chooseBlue();
                        }, 2000);
                    }}
                >
                    <Text style={styles.buttonText}>Start Game</Text>
                </TouchableOpacity>
            ) : (
                <>
                    {/* display round counter */}
                    <Text style={styles.roundText}>
                        Rounds: {reactionTimes.length}
                    </Text>
                    {/* display incorrect taps counter */}
                    <Text style={styles.incorrectText}>
                        Incorrect Taps: {incorrectTaps}
                    </Text>
                    
                    <View style={styles.grid}>
                        {/* Row 1 */}
                        <View style={styles.row}>
                            <Pressable 
                                onPressIn={() => handleSquaretap(0)}
                                onPressOut={() => handleSquareRelease(0)}
                            >
                                <StroopBrick color={gridColors[0]} text="1" textColor="#000" />
                            </Pressable>
                            <Pressable 
                                onPressIn={() => handleSquaretap(1)}
                                onPressOut={() => handleSquareRelease(1)}
                            >
                                <StroopBrick color={gridColors[1]} text="2" textColor="#000" />
                            </Pressable>
                        </View>
                        
                        {/* Row 2 */}
                        <View style={styles.row}>
                            <Pressable 
                                onPressIn={() => handleSquaretap(2)}
                                onPressOut={() => handleSquareRelease(2)}
                            >
                                <StroopBrick color={gridColors[2]} text="3" textColor="#000" />
                            </Pressable>
                            <Pressable 
                                onPressIn={() => handleSquaretap(3)}
                                onPressOut={() => handleSquareRelease(3)}
                            >
                                <StroopBrick color={gridColors[3]} text="4" textColor="#000" />
                            </Pressable>
                        </View>
                    </View>
                    <GameTimer time={60} onTimeUp={handleGameEnd} />
                </>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
    },
    grid: {
        alignItems: 'center',
        marginVertical: 20,
    },
    row: {
        flexDirection: 'row',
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
    roundText: { // new style for round counter
        fontSize: 18,
        marginBottom: 10,
        fontWeight: 'bold',
    },
    incorrectText: {
        fontSize: 16,
        marginBottom: 20,
        color: '#FF3B30',
        fontWeight: 'bold',
    },
});