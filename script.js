document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const soundboard = document.querySelector('.soundboard');
    const animationArea = document.getElementById('animationArea');
    const character = document.getElementById('character');
    const audioPlayer = document.getElementById('audioPlayer');
    const recordBtn = document.getElementById('recordBtn');
    const playBtn = document.getElementById('playBtn');
    const clearBtn = document.getElementById('clearBtn');
    
    // Sound data with working audio URLs
    const sounds = [
        { 
            id: 'explosion', 
            label: 'Explosion', 
            icon: 'fa-bomb', 
            color: '#e94560', 
            animation: 'shake',
            audio: 'https://assets.mixkit.co/active_storage/sfx/1684/1684-preview.mp3'
        },
        { 
            id: 'laser', 
            label: 'Laser', 
            icon: 'fa-bolt', 
            color: '#00bcd4', 
            animation: 'flash',
            audio: 'https://assets.mixkit.co/active_storage/sfx/1681/1681-preview.mp3'
        },
        { 
            id: 'jump', 
            label: 'Jump', 
            icon: 'fa-arrow-up', 
            color: '#4caf50', 
            animation: 'jump',
            audio: 'https://assets.mixkit.co/active_storage/sfx/239/239-preview.mp3'
        },
        { 
            id: 'coin', 
            label: 'Coin', 
            icon: 'fa-coins', 
            color: '#ffc107', 
            animation: 'spin',
            audio: 'https://assets.mixkit.co/active_storage/sfx/600/600-preview.mp3'
        },
        { 
            id: 'powerup', 
            label: 'Power Up', 
            icon: 'fa-level-up-alt', 
            color: '#9c27b0', 
            animation: 'jump',
            audio: 'https://assets.mixkit.co/active_storage/sfx/253/253-preview.mp3'
        },
        { 
            id: 'hurt', 
            label: 'Hurt', 
            icon: 'fa-heart-broken', 
            color: '#f44336', 
            animation: 'shake',
            audio: 'https://assets.mixkit.co/active_storage/sfx/213/213-preview.mp3'
        },
        { 
            id: 'victory', 
            label: 'Victory', 
            icon: 'fa-trophy', 
            color: '#ff9800', 
            animation: 'jump',
            audio: 'https://assets.mixkit.co/active_storage/sfx/2015/2015-preview.mp3'
        },
        { 
            id: 'click', 
            label: 'Click', 
            icon: 'fa-mouse-pointer', 
            color: '#607d8b', 
            animation: 'flash',
            audio: 'https://assets.mixkit.co/active_storage/sfx/1109/1109-preview.mp3'
        }
    ];
    
    // Recording variables
    let isRecording = false;
    let recordedSequence = [];
    let recordingStartTime;
    
    // Create sound buttons
    sounds.forEach(sound => {
        const button = document.createElement('button');
        button.className = 'sound-btn';
        button.id = sound.id;
        button.innerHTML = `
            <i class="fas ${sound.icon}"></i>
            <span class="label">${sound.label}</span>
        `;
        button.style.backgroundColor = sound.color;
        
        // Add touchstart for mobile devices
        button.addEventListener('mousedown', () => handleSoundPlay(sound));
        button.addEventListener('touchstart', (e) => {
            e.preventDefault();
            handleSoundPlay(sound);
        });
        
        soundboard.appendChild(button);
    });
    
    // Handle sound play with user gesture requirement
    function handleSoundPlay(sound) {
        // First create the audio element
        const audio = new Audio(sound.audio);
        
        // Play audio with catch for any errors
        audio.play().catch(error => {
            console.log("Audio playback failed:", error);
            // Show message to user if needed
            alert("Please interact with the page first to enable audio");
        });
        
        // Trigger animation
        triggerAnimation(sound.animation);
        
        // Create particles
        createParticles(sound.id);
        
        // If recording, add to sequence
        if (isRecording) {
            const timeSinceStart = Date.now() - recordingStartTime;
            recordedSequence.push({
                soundId: sound.id,
                animation: sound.animation,
                time: timeSinceStart
            });
        }
    }
    
    // Trigger animation
    function triggerAnimation(animation) {
        character.classList.add(animation);
        
        // Remove animation class after animation ends
        character.addEventListener('animationend', function() {
            character.classList.remove(animation);
        }, { once: true });
    }
    
    // Create particles
    function createParticles(soundId) {
        const particleCount = soundId === 'explosion' ? 30 : 15;
        const colors = {
            explosion: '#e94560',
            laser: '#00bcd4',
            jump: '#4caf50',
            coin: '#ffc107',
            powerup: '#9c27b0',
            hurt: '#f44336',
            victory: '#ff9800',
            click: '#607d8b'
        };
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Position particles around the character
            const x = character.offsetLeft + character.offsetWidth / 2;
            const y = character.offsetTop + character.offsetHeight / 2;
            
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.backgroundColor = colors[soundId];
            
            // Random size
            const size = Math.random() * 10 + 5;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            // Random animation
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 5 + 2;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            animationArea.appendChild(particle);
            
            // Animate particle
            let posX = x;
            let posY = y;
            let opacity = 1;
            
            const animate = () => {
                posX += vx;
                posY += vy;
                opacity -= 0.02;
                
                particle.style.left = `${posX}px`;
                particle.style.top = `${posY}px`;
                particle.style.opacity = opacity;
                
                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    particle.remove();
                }
            };
            
            requestAnimationFrame(animate);
        }
    }
    
    // Recording functionality
    recordBtn.addEventListener('click', function() {
        // First play a silent sound to enable audio on iOS
        const silentAudio = new Audio('data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU...');
        silentAudio.play().catch(e => console.log("Silent audio play failed:", e));
        
        isRecording = !isRecording;
        
        if (isRecording) {
            // Start recording
            recordedSequence = [];
            recordingStartTime = Date.now();
            recordBtn.classList.add('recording');
            recordBtn.innerHTML = '<i class="fas fa-circle"></i> Stop';
            playBtn.disabled = true;
            clearBtn.disabled = true;
        } else {
            // Stop recording
            recordBtn.classList.remove('recording');
            recordBtn.innerHTML = '<i class="fas fa-circle"></i> Record';
            playBtn.disabled = recordedSequence.length === 0;
            clearBtn.disabled = recordedSequence.length === 0;
        }
    });
    
    // Play recorded sequence
    playBtn.addEventListener('click', function() {
        if (recordedSequence.length === 0) return;
        
        playBtn.disabled = true;
        recordBtn.disabled = true;
        clearBtn.disabled = true;
        
        recordedSequence.forEach((item, index) => {
            setTimeout(() => {
                const sound = sounds.find(s => s.id === item.soundId);
                if (sound) {
                    const audio = new Audio(sound.audio);
                    audio.play().catch(e => console.log("Sequence audio play failed:", e));
                    triggerAnimation(sound.animation);
                    createParticles(sound.id);
                }
                
                // Enable buttons after last item
                if (index === recordedSequence.length - 1) {
                    setTimeout(() => {
                        playBtn.disabled = false;
                        recordBtn.disabled = false;
                        clearBtn.disabled = false;
                    }, 1000);
                }
            }, item.time);
        });
    });
    
    // Clear recorded sequence
    clearBtn.addEventListener('click', function() {
        recordedSequence = [];
        playBtn.disabled = true;
        clearBtn.disabled = true;
    });
    
    // Add click event to document to enable audio on first interaction
    document.addEventListener('click', function enableAudio() {
        // Play silent audio to unlock audio on iOS
        const silentAudio = new Audio('data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU...');
        silentAudio.play().catch(e => console.log("Silent audio play failed:", e));
        
        // Remove this event after first interaction
        document.removeEventListener('click', enableAudio);
    }, { once: true });
});
