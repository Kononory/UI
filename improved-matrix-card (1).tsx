import { useState, useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

// Matrix Effect Component with Ripple Effect
const MatrixEffect = ({ className = '', style = {} }) => {
  const canvasRef = useRef(null);
  const ripplesRef = useRef([]);
  
  const handleTouch = (e) => {
    e.preventDefault();
    
    if (!canvasRef.current || e.touches.length === 0) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    
    const touch = e.touches[0];
    
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    
    ripplesRef.current.push({
      id: Date.now(),
      x,
      y,
      size: 0,
      opacity: 1.0,
      maxSize: Math.max(canvas.width, canvas.height) * 0.6,
    });
  };
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    const characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ:;<>?@=#*+-_.';
    
    const fontSize = 14;
    const columns = Math.ceil(canvas.width / fontSize);
    
    const drops = Array(columns).fill(0);
    
    const charDisplacement = Array(columns).fill().map(() => 
      Array(Math.ceil(canvas.height / fontSize) + 1).fill().map(() => ({ x: 0, y: 0 }))
    );
    
    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < columns; i++) {
        for (let j = 0; j < charDisplacement[i].length; j++) {
          if (charDisplacement[i][j].x !== 0 || charDisplacement[i][j].y !== 0) {
            charDisplacement[i][j].x *= 0.95;
            charDisplacement[i][j].y *= 0.95;
            
            if (Math.abs(charDisplacement[i][j].x) < 0.1) charDisplacement[i][j].x = 0;
            if (Math.abs(charDisplacement[i][j].y) < 0.1) charDisplacement[i][j].y = 0;
          }
        }
      }
      
      if (ripplesRef.current.length > 0) {
        ripplesRef.current.forEach((ripple) => {
          const waveWidth = 70;
          
          for (let i = 0; i < columns; i++) {
            for (let j = 0; j < Math.ceil(canvas.height / fontSize) + 1; j++) {
              const charX = i * fontSize;
              const charY = j * fontSize;
              const dx = charX - ripple.x;
              const dy = charY - ripple.y;
              const distance = Math.sqrt(dx * dx + dy * dy);
              
              const distFromWavePeak = Math.abs(distance - ripple.size);
              
              if (distFromWavePeak < waveWidth) {
                const waveIntensity = 1 - (distFromWavePeak / waveWidth);
                const angle = Math.atan2(dy, dx);
                
                const displacement = waveIntensity * ripple.opacity * 20;
                
                const displacementX = Math.cos(angle) * displacement;
                const displacementY = Math.sin(angle) * displacement;
                
                charDisplacement[i][j].x += displacementX * 0.3;
                charDisplacement[i][j].y += displacementY * 0.3;
                
                const maxDisplacement = fontSize * 1.2;
                charDisplacement[i][j].x = Math.max(-maxDisplacement, Math.min(maxDisplacement, charDisplacement[i][j].x));
                charDisplacement[i][j].y = Math.max(-maxDisplacement, Math.min(maxDisplacement, charDisplacement[i][j].y));
              }
            }
          }
          
          ripple.size += 8;
          ripple.opacity -= 0.01;
        });
        
        ripplesRef.current = ripplesRef.current.filter(
          ripple => ripple.opacity > 0 && ripple.size < ripple.maxSize
        );
      }
      
      for (let i = 0; i < drops.length; i++) {
        const text = characters[Math.floor(Math.random() * characters.length)];
        
        const currentRow = Math.floor(drops[i]);
        
        const displacement = charDisplacement[i][currentRow] || { x: 0, y: 0 };
        
        const baseColor = '#8A53FF';
        ctx.fillStyle = baseColor;
        ctx.font = `${fontSize}px monospace`;
        
        ctx.fillText(
          text, 
          i * fontSize + displacement.x, 
          drops[i] * fontSize + displacement.y
        );
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        
        drops[i]++;
      }
    };
    
    const interval = setInterval(draw, 33);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);
  
  return (
    <canvas
      ref={canvasRef}
      className={className}
      onClick={(e) => {
        if (!canvasRef.current) return;
        
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        ripplesRef.current.push({
          id: Date.now(),
          x,
          y,
          size: 0,
          opacity: 1.0,
          maxSize: Math.max(canvas.width, canvas.height) * 0.6,
        });
      }}
      onTouchStart={handleTouch}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        opacity: 0.4,
        cursor: 'pointer',
        touchAction: 'manipulation',
        ...style
      }}
    />
  );
};

// Button Particles Component
const ButtonParticles = ({ isHovered }) => {
  const [particles, setParticles] = useState([]);
  const requestRef = useRef();
  
  useEffect(() => {
    if (!isHovered) {
      setParticles([]);
      return;
    }
    
    const initialParticles = [];
    for (let i = 0; i < 12; i++) {
      initialParticles.push({
        id: Math.random().toString(36).substring(2, 9),
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.2
      });
    }
    setParticles(initialParticles);
    
    const animateParticles = () => {
      if (!isHovered) return;
      
      setParticles(prevParticles => 
        prevParticles.map(p => ({
          ...p,
          x: p.x + p.speedX,
          y: p.y + p.speedY,
          speedX: (p.x <= 0 || p.x >= 100) ? -p.speedX : p.speedX,
          speedY: (p.y <= 0 || p.y >= 100) ? -p.speedY : p.speedY,
        }))
      );
      
      requestRef.current = requestAnimationFrame(animateParticles);
    };
    
    requestRef.current = requestAnimationFrame(animateParticles);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isHovered]);
  
  if (!isHovered) return null;
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            boxShadow: '0 0 4px rgba(255, 255, 255, 0.5)',
            opacity: particle.opacity,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </div>
  );
};

// Animated Button Component
const AnimatedButton = ({ children, className, style, onClick, ...rest }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <button
      className={`${className} relative overflow-hidden`}
      style={style}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      {...rest}
    >
      <ButtonParticles isHovered={isHovered} />
      {children}
    </button>
  );
};

// Tilt Card Component
const TiltCard = ({ children, className, style }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);
  const requestRef = useRef();
  
  // Function to create a new particle
  const createParticle = (x, y) => {
    return {
      id: Math.random().toString(36).substring(2, 9),
      x,
      y,
      size: Math.random() * 3 + 1,
      color: `rgba(255, 255, 255, ${Math.random() * 0.4 + 0.1})`,
      velocity: {
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2 - 1, // Mostly upward
      },
      lifetime: Math.random() * 1000 + 500,
      born: Date.now(),
    };
  };
  
  // Generate particles at cursor position
  useEffect(() => {
    if (!isHovered) return;
    
    const generateParticles = () => {
      if (!isHovered) return;
      
      if (isHovered && cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        
        if (Math.random() > 0.7) {
          const newParticles = [...particles];
          
          const count = Math.floor(Math.random() * 2) + 1;
          for (let i = 0; i < count; i++) {
            const offsetX = (Math.random() - 0.5) * 20;
            const offsetY = (Math.random() - 0.5) * 20;
            
            newParticles.push(
              createParticle(
                cursorPos.x + offsetX, 
                cursorPos.y + offsetY
              )
            );
          }
          
          if (newParticles.length > 30) {
            newParticles.splice(0, newParticles.length - 30);
          }
          
          setParticles(newParticles);
        }
      }
      
      requestRef.current = requestAnimationFrame(generateParticles);
    };
    
    requestRef.current = requestAnimationFrame(generateParticles);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isHovered, cursorPos, particles]);
  
  // Update particles (animation)
  useEffect(() => {
    if (!isHovered || particles.length === 0) return;
    
    const updateParticles = () => {
      const now = Date.now();
      const updatedParticles = particles
        .filter(p => now - p.born < p.lifetime)
        .map(p => {
          const progress = (now - p.born) / p.lifetime;
          
          const newOpacity = 1 - progress;
          
          return {
            ...p,
            x: p.x + p.velocity.x,
            y: p.y + p.velocity.y,
            velocity: {
              x: p.velocity.x * 0.98,
              y: p.velocity.y * 0.98,
            },
            size: p.size * (1 - progress * 0.5),
            color: p.color.replace(/[\d.]+\)$/, `${newOpacity})`),
          };
        });
      
      setParticles(updatedParticles);
      
      if (updatedParticles.length > 0) {
        requestAnimationFrame(updateParticles);
      }
    };
    
    const animationId = requestAnimationFrame(updateParticles);
    return () => cancelAnimationFrame(animationId);
  }, [isHovered, particles]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCursorPos({ x, y });
    
    const tiltX = (rect.height / 2 - y) / 20;
    const tiltY = (x - rect.width / 2) / 20;
    
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
    setParticles([]);
  };

  const combinedStyle = {
    ...style,
    transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovered ? 1.03 : 1})`,
    transition: 'transform 0.1s ease-out'
  };

  return (
    <div
      ref={cardRef}
      className={`${className} relative overflow-hidden`}
      style={combinedStyle}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Cursor following particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          style={{
            position: 'absolute',
            left: particle.x,
            top: particle.y,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            borderRadius: '50%',
            backgroundColor: particle.color,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            zIndex: 5,
            pointerEvents: 'none',
          }}
        />
      ))}
      
      {/* Static background particles */}
      {isHovered && (
        <>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </>
      )}
      
      {children}
    </div>
  );
};

// Glassmorphism Credit Card Component with 3D Tilt and Matrix Transform
const GlassmorphismCard = ({ cardNumber = '5319 7501 0000 0000', cardHolder = 'Jeremy Wagemans', expiry = '12/24', className = '' }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [particles, setParticles] = useState([]);
  const [hoverDuration, setHoverDuration] = useState(0);
  const [showMatrix, setShowMatrix] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [matrixProgress, setMatrixProgress] = useState(0);
  const requestRef = useRef();
  const hoverTimerRef = useRef(null);
  const matrixFrameRef = useRef(null);
  const transitionTimerRef = useRef(null);
  const [matrixChars, setMatrixChars] = useState([]);
  const [matrixVisible, setMatrixVisible] = useState(false);
  const [circleCenter, setCircleCenter] = useState({ x: 0, y: 0 });
  const [circleRadius, setCircleRadius] = useState(0);
  
  // Card dimensions
  const cardWidth = 380;
  const cardHeight = 240;
  
  // Timer for matrix transformation - instant activation on hover
  useEffect(() => {
    if (isHovered && !showMatrix && !isTransitioning) {
      // Set starting position for the circle animation at center of card
      setCircleCenter({ 
        x: cardWidth / 2, 
        y: cardHeight / 2 
      });
      
      // Start with a small radius
      setCircleRadius(0);
      
      // Immediately start transition on hover
      setIsTransitioning(true);
      setMatrixVisible(true); // Make sure matrix is visible
      startMatrixTransition();
    } else if (!isHovered) {
      // Reset all states when not hovering
      if (transitionTimerRef.current) {
        clearInterval(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
      setIsTransitioning(false);
      setShowMatrix(false);
      setMatrixVisible(false);
      setMatrixProgress(0);
      setCircleRadius(0);
      
      // Cancel matrix animation frame
      if (matrixFrameRef.current) {
        cancelAnimationFrame(matrixFrameRef.current);
        matrixFrameRef.current = null;
      }
    }
    
    return () => {
      if (transitionTimerRef.current) clearInterval(transitionTimerRef.current);
      if (matrixFrameRef.current) cancelAnimationFrame(matrixFrameRef.current);
    };
  }, [isHovered, showMatrix, isTransitioning, cardWidth, cardHeight]);
  
  // Start the matrix transition animation
  const startMatrixTransition = () => {
    // Initialize matrices for card fields
    initializeMatrixGrid();
    
    // Set initial state
    setMatrixProgress(0);
    setMatrixVisible(true);
    
    // Setup transition animation
    const totalTransitionTime = 2500; // 2.5 seconds for the entire transition
    const startTime = Date.now();
    const maxRadius = Math.sqrt(Math.pow(cardWidth, 2) + Math.pow(cardHeight, 2)) / 2;
    
    // Create transition timer
    transitionTimerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(100, (elapsed / totalTransitionTime) * 100);
      
      // Update matrix progress
      setMatrixProgress(progress);
      
      // Update circle radius based on progress (expand circle)
      setCircleRadius((progress / 100) * maxRadius);
      
      // Complete transition
      if (progress >= 100) {
        clearInterval(transitionTimerRef.current);
        transitionTimerRef.current = null;
        setIsTransitioning(false);
        setShowMatrix(true);
        setCircleRadius(maxRadius);
      }
    }, 30); // Update approximately every 30ms
  };
  
  // Calculate visible card elements based on transition progress
  const getFieldVisibility = () => {
    if (!isTransitioning) {
      return {
        showCardNumber: !showMatrix,
        showCardHolder: !showMatrix,
        showExpiry: !showMatrix,
        showCardDetails: !showMatrix
      };
    }
    
    return {
      showCardNumber: matrixProgress < 30,
      showCardHolder: matrixProgress < 60,
      showExpiry: matrixProgress < 90,
      showCardDetails: true // Always show some version of card details during transition
    };
  };
  
  // Initialize matrix character grid to cover the entire card
  const initializeMatrixGrid = () => {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ:;<>?@=#*+-_.!$%^&';
    
    // Calculate grid dimensions to ensure full card coverage 
    // Use even smaller font size to fit more characters and ensure full coverage
    const cellSize = 8; // Size in pixels for each matrix cell - smaller to fill more space
    
    // Add extra padding to ensure complete coverage (5 extra cells on each side)
    const padding = 5;
    const cols = Math.ceil(cardWidth / cellSize) + padding * 2; 
    const rows = Math.ceil(cardHeight / cellSize) + padding * 2;
    
    // Calculate starting positions to center the grid
    const startX = -padding * cellSize;
    const startY = -padding * cellSize;
    
    // Create initial grid with no visible characters
    const grid = [];
    for (let i = 0; i < rows; i++) {
      const row = [];
      for (let j = 0; j < cols; j++) {
        // Calculate cell position for circular reveal
        const cellX = startX + j * cellSize;
        const cellY = startY + i * cellSize;
        
        // Calculate distance from center
        const dx = cellX - circleCenter.x;
        const dy = cellY - circleCenter.y;
        const distFromCenter = Math.sqrt(dx * dx + dy * dy);
        
        // Calculate angle for wave animation
        const angle = Math.atan2(dy, dx);
        
        // Randomly assign initial phase for pulsation
        const pulsationPhase = Math.random() * Math.PI * 2;
        
        row.push({
          char: chars[Math.floor(Math.random() * chars.length)],
          opacity: 0, // Start invisible
          targetOpacity: Math.random() * 0.5 + 0.5,
          changeRate: Math.random() * 0.1 + 0.05,
          distFromCenter, // Store distance for circle animation
          angle, // Store angle for wave animation
          visible: false,
          x: cellX,
          y: cellY,
          pulsationPhase, // For pulsation effect
          pulsationSpeed: 0.001 + Math.random() * 0.003 // Speed varies slightly between characters
        });
      }
      grid.push(row);
    }
    
    setMatrixChars(grid);
  };
  
  // Add circular wave-like animation to matrix when it's visible
  useEffect(() => {
    if (!matrixVisible) return;
    
    const animateMatrixChars = () => {
      const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ:;<>?@=#*+-_.!$%^&';
      
      // Create wave effect with time
      const now = Date.now();
      const waveSpeed = 0.003; // Lower for slower wave
      const waveFrequency = 0.2; // Higher for more waves
      const waveAmplitude = 15; // Higher for bigger wave effect
      const currentRadius = circleRadius; // Current circle radius
      
      // Update matrix characters based on current radius and wave animation
      setMatrixChars(prevGrid => {
        const updatedGrid = prevGrid.map(row => 
          row.map(cell => {
            // Create a circular wave pattern that expands from the center
            // Plus a ripple effect using sine wave
            const timeFactor = now * waveSpeed;
            
            // Ripple effect: distance from expanding circle edge + sine wave based on angle
            const waveOffset = Math.sin(cell.angle * waveFrequency + timeFactor) * waveAmplitude;
            
            // Adjust the circle's edge with the wave effect
            const circleEdgeDistance = Math.abs(cell.distFromCenter - currentRadius);
            
            // Apply wave effect to create a rippling circle edge
            const distanceThreshold = 30 + waveOffset; // Base threshold + wave effect
            
            // Always make all cells visible after full expansion
            const isFullyExpanded = matrixProgress >= 100;
            
            // Determine if this cell should be visible based on circular expansion or full completion
            const isVisible = isFullyExpanded || circleEdgeDistance < distanceThreshold || cell.distFromCenter < currentRadius;
            
            // If becoming visible for the first time
            if (isVisible && !cell.visible) {
              return {
                ...cell,
                visible: true,
                opacity: 0.1, // Start faint
                fadeInStart: now
              };
            }
            
            // If visible, animate opacity and character changes
            if (cell.visible) {
              // Fade in effect
              const fadeInElapsed = now - (cell.fadeInStart || now);
              const fadeInDuration = 300; // ms to reach full opacity
              
              // Calculate base opacity (without pulsation)
              let baseOpacity = isFullyExpanded ? 0.8 : cell.targetOpacity; // Higher opacity when fully expanded
              
              if (fadeInElapsed < fadeInDuration) {
                baseOpacity = Math.min(baseOpacity, (fadeInElapsed / fadeInDuration) * baseOpacity);
              }
              
              // Add pulsation effect to opacity for fully expanded state
              let finalOpacity = baseOpacity;
              if (isFullyExpanded) {
                // Create pulsating effect using sine wave based on time and character's unique phase
                const pulsationTime = now * cell.pulsationSpeed;
                const pulsationFactor = (Math.sin(pulsationTime + cell.pulsationPhase) + 1) * 0.2; // Oscillates between 0 and 0.4
                
                // Apply pulsation to opacity
                finalOpacity = baseOpacity * (0.8 + pulsationFactor);
                
                // Add proximity-based pulsation for a wave-like effect
                const distFromCenter = cell.distFromCenter;
                const maxDist = Math.sqrt(cardWidth * cardWidth + cardHeight * cardHeight) / 2;
                const normalizedDist = distFromCenter / maxDist;
                
                // Create circular waves emanating from center
                const wavePhase = now * 0.002; // Speed of the waves
                const waveFactor = Math.sin(normalizedDist * 10 - wavePhase) * 0.15; // Wave intensity
                
                finalOpacity = Math.min(1, finalOpacity + waveFactor);
              }
              
              // Randomly change characters once fully visible
              // Characters closer to the circle's edge change more frequently
              const distFromEdge = Math.abs(cell.distFromCenter - currentRadius);
              const edgeProximityFactor = Math.max(0, 1 - (distFromEdge / 30));
              
              // Increase change rate for all cells when fully expanded
              const changeRateBoost = isFullyExpanded 
                ? 1.5 + Math.random() * 0.5 
                : 1 + edgeProximityFactor * 2;
              
              const fullVisibility = fadeInElapsed >= fadeInDuration;
              const shouldChange = fullVisibility && Math.random() < (cell.changeRate * changeRateBoost);
              
              return {
                ...cell,
                char: shouldChange ? chars[Math.floor(Math.random() * chars.length)] : cell.char,
                opacity: finalOpacity
              };
            }
            
            return cell;
          })
        );
        
        return updatedGrid;
      });
      
      matrixFrameRef.current = requestAnimationFrame(animateMatrixChars);
    };
    
    matrixFrameRef.current = requestAnimationFrame(animateMatrixChars);
    
    return () => {
      if (matrixFrameRef.current) {
        cancelAnimationFrame(matrixFrameRef.current);
      }
    };
  }, [matrixVisible, matrixProgress, circleRadius, cardWidth, cardHeight]);
  
  // Generate particles on hover
  useEffect(() => {
    if (!isHovered) {
      setParticles([]);
      return;
    }
    
    // Initialize particles
    const initialParticles = [];
    for (let i = 0; i < 12; i++) {
      initialParticles.push({
        id: Math.random().toString(36).substring(2, 9),
        x: Math.random() * 100, // % position
        y: Math.random() * 100,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.2
      });
    }
    setParticles(initialParticles);
    
    // Animate particles
    const animateParticles = () => {
      setParticles(prevParticles => 
        prevParticles.map(p => ({
          ...p,
          x: p.x + p.speedX,
          y: p.y + p.speedY,
          // Bounce off edges
          speedX: (p.x <= 0 || p.x >= 100) ? -p.speedX : p.speedX,
          speedY: (p.y <= 0 || p.y >= 100) ? -p.speedY : p.speedY,
        }))
      );
      
      requestRef.current = requestAnimationFrame(animateParticles);
    };
    
    requestRef.current = requestAnimationFrame(animateParticles);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isHovered]);
  
  // Handle mouse movement for tilt effect
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    
    // Get cursor position relative to the card
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate tilt values
    const tiltX = (rect.height / 2 - y) / 10; // More subtle tilt
    const tiltY = (x - rect.width / 2) / 10;
    
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };
  
  // Light reflections that move with tilt
  const getReflectionStyle = () => {
    return {
      background: `
        radial-gradient(
          circle at ${50 + tilt.y * 3}% ${50 - tilt.x * 3}%, 
          rgba(255, 255, 255, 0.15) 0%, 
          transparent 60%
        )
      `,
    };
  };
  
  // Get card field visibility states
  const { showCardNumber, showCardHolder, showExpiry, showCardDetails } = getFieldVisibility();

  return (
    <div 
      ref={cardRef}
      className={`relative rounded-xl overflow-hidden shadow-xl ${className}`}
      style={{
        width: `${cardWidth}px`,
        height: `${cardHeight}px`,
        background: 'rgba(255, 255, 255, 0.1)',
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovered ? 1.05 : 1})`,
        transition: 'transform 0.08s ease-out',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: isHovered 
          ? '0 15px 35px rgba(0, 0, 0, 0.3), 0 0 15px rgba(138, 83, 255, 0.5)' 
          : '0 10px 30px rgba(0, 0, 0, 0.15)'
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glassmorphism light reflection (always present) */}
      <div 
        className="absolute inset-0 pointer-events-none z-10"
        style={getReflectionStyle()}
      />
      
      {/* Card content - disappears during transition */}
      {(showCardDetails && !isHovered) && (
        <div className="relative z-10 p-6 h-full flex flex-col justify-between" 
          style={{
            opacity: isTransitioning ? (100 - matrixProgress) / 100 : 1,
            transition: 'opacity 0.3s ease'
          }}
        >
          <div className="flex justify-between items-center">
            <div className="w-12 h-10" style={{ 
              background: 'linear-gradient(45deg, #ffd700 0%, #ffb700 100%)',
              borderRadius: '4px'
            }}>
              <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-1 p-1">
                <div className="bg-gradient-to-br from-white/80 to-transparent rounded-sm"></div>
                <div className="bg-gradient-to-bl from-white/80 to-transparent rounded-sm"></div>
                <div className="bg-gradient-to-tr from-white/80 to-transparent rounded-sm"></div>
                <div className="bg-gradient-to-tl from-white/80 to-transparent rounded-sm"></div>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="w-6 h-6 rounded-full bg-gray-400 opacity-80 mr-1"></div>
              <div className="w-6 h-6 rounded-full bg-gray-400 opacity-80 ml-1" style={{ marginLeft: '-0.75rem' }}></div>
            </div>
          </div>
          
          {/* Card number */}
          <div className="text-white text-xl tracking-widest font-mono">
            {cardNumber}
          </div>
          
          <div className="flex justify-between items-end">
            {/* Card holder */}
            <div>
              <div className="text-gray-300 text-xs mb-1">Card Holder</div>
              <div className="text-white font-medium">{cardHolder}</div>
            </div>
            
            {/* Expiry */}
            <div>
              <div className="text-gray-300 text-xs mb-1">Expiry</div>
              <div className="text-white font-medium">{expiry}</div>
            </div>
          </div>
        </div>
      )}
      
      {/* Matrix code overlay with circular motion effect */}
      {isHovered && (
        <div className="absolute inset-0 overflow-hidden rounded-xl">
          <div className="absolute inset-0 z-20"
            style={{ 
              fontFamily: 'monospace',
              color: 'rgba(255, 255, 255, 0.9)',
              textShadow: '0 0 5px rgba(255, 255, 255, 0.5)',
              fontSize: '10px',  // Smaller font size to fit more characters
              background: 'transparent',
              boxShadow: 'inset 0 0 30px rgba(255, 255, 255, 0.1)',
              padding: '0',
              width: '100%',
              height: '100%',
              overflow: 'hidden'
            }}
          >
            {matrixChars.flat().map((cell, index) => {
              // Skip rendering if cell is not initialized
              if (!cell) return null;
              
              return (
                <div
                  key={index}
                  style={{ 
                    opacity: cell.opacity || 0,
                    width: '10px',  // Smaller width for each cell
                    height: '10px', // Smaller height for each cell
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    transition: 'opacity 0.2s ease',
                    position: 'absolute',
                    left: cell.x,
                    top: cell.y,
                  }}
                >
                  {cell.char || '0'}
                </div>
              );
            })}
          </div>
          
          {/* Add glassmorphism light reflection to matrix mode */}
          <div 
            className="absolute inset-0 pointer-events-none z-25"
            style={{
              background: `
                radial-gradient(
                  circle at ${50 + tilt.y * 3}% ${50 - tilt.x * 3}%, 
                  rgba(255, 255, 255, 0.15) 0%, 
                  transparent 60%
                )
              `,
            }}
          />
        </div>
      )}
      
      {/* Edge highlight effect that changes with tilt */}
      {isHovered && (
        <div 
          className="absolute inset-0 rounded-xl pointer-events-none z-5"
          style={{
            boxShadow: `
              inset ${-tilt.y * 0.5}px ${tilt.x * 0.5}px 15px rgba(255, 255, 255, 0.1),
              inset ${tilt.y * 0.5}px ${-tilt.x * 0.5}px 15px rgba(0, 0, 0, 0.1)
            `,
          }}
        />
      )}
      
      {/* Hover particles (only shown in normal mode) */}
      {isHovered && !showMatrix && particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full z-30 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            boxShadow: '0 0 4px rgba(255, 255, 255, 0.5)',
            opacity: particle.opacity,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </div>
  );
};

// Payment Security Page with One Card
const PaymentSecurityPage = ({ onBackToPricing }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative" style={{
      background: 'radial-gradient(circle at center, rgba(161, 84, 209, 1) 0%, rgba(90, 30, 156, 1) 40%, rgba(53, 16, 94, 1) 60%, rgba(24, 6, 45, 1) 90%)',
      backgroundSize: '200% 200%',
      boxShadow: 'inset 0 0 200px rgba(12, 3, 27, 0.8)',
      animation: 'gradientPulse 15s ease infinite'
    }}>
      {/* Content */}
      <div className="w-full max-w-6xl mx-auto z-10 flex flex-col items-center">
        {/* Single Centered Credit Card */}
        <div className="mb-12 mt-8 flex justify-center items-center">
          <GlassmorphismCard 
            cardNumber="5319 7501 0000 0000" 
            cardHolder="Jeremy Wagemans" 
            expiry="12/24" 
          />
        </div>
        
        {/* Heading */}
        <h1 className="text-6xl font-bold mb-4 text-center" style={{
          background: 'linear-gradient(to bottom, rgba(255, 255, 255, 1), rgba(220, 220, 220, 0.9))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Flexible Payments Security
        </h1>
        
        {/* Subheading */}
        <h2 className="text-3xl text-gray-300 mb-10 text-center">
          Maximum protection, minimum compliance burden
        </h2>
        
        {/* Description */}
        <p className="text-gray-300 text-center max-w-3xl mb-10 leading-relaxed">
          Take control of your payments stack — easily tokenize cards, optimize
          margins, comply with PCI, avoid gateway lock-in, or spin-up card issuing
          programs.
        </p>
        
        {/* CTA Button */}
        <AnimatedButton 
          className="text-white rounded-full px-8 py-4 font-medium text-lg flex items-center space-x-2"
          onClick={onBackToPricing}
          style={{
            background: 'linear-gradient(90deg, rgba(108, 99, 255, 1) 0%, rgba(138, 83, 255, 1) 100%)',
            boxShadow: '0 0 15px rgba(138, 83, 255, 0.5), inset 0 0 8px rgba(255, 255, 255, 0.5)'
          }}
        >
          <span>View prices</span>
          <ArrowRight size={20} />
        </AnimatedButton>
      </div>
      
      {/* Add keyframe animations */}
      <style>
        {`
          @keyframes gradientPulse {
            0% { background-position: 0% 0%; }
            50% { background-position: 100% 100%; }
            100% { background-position: 0% 0%; }
          }
          
          @keyframes glow {
            0% { opacity: 0.7; }
            50% { opacity: 1; }
            100% { opacity: 0.7; }
          }
          
          @keyframes float1 {
            0% { transform: translateY(0); }
            100% { transform: translateY(-15px) scale(0.8); }
          }
          
          @keyframes float2 {
            0% { transform: translateY(0); }
            100% { transform: translateY(-20px) scale(0.7); }
          }
          
          @keyframes float3 {
            0% { transform: translateY(0) translateX(0); }
            100% { transform: translateY(-10px) translateX(10px) scale(0.85); }
          }
          
          @keyframes float4 {
            0% { transform: translateY(0) translateX(0); }
            100% { transform: translateY(-15px) translateX(-10px) scale(0.9); }
          }
        `}
      </style>
    </div>
  );
};

const App = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly');
  const [currentPage, setCurrentPage] = useState('pricing');
  const [badgeHovered, setBadgeHovered] = useState(false);
  
  const handleBadgeClick = () => {
    setCurrentPage(currentPage === 'pricing' ? 'security' : 'pricing');
  };
  
  return (
    <div className="app">
      <style>
        {`
          @keyframes gradientPulse {
            0% { background-position: 0% 0%; }
            50% { background-position: 100% 100%; }
            100% { background-position: 0% 0%; }
          }
          
          @keyframes glow {
            0% { opacity: 0.7; }
            50% { opacity: 1; }
            100% { opacity: 0.7; }
          }
          
          @media (min-width: 1024px) {
            .pricing-container {
              display: flex;
              flex-direction: row;
            }
            
            .pricing-card {
              width: calc(33.333% - 1rem);
              min-width: 280px;
            }
          }
          
          @media (max-width: 1023px) {
            .pricing-container {
              display: flex;
              flex-direction: column;
            }
            
            .pricing-card {
              width: 100%;
              margin-bottom: 1.5rem;
            }
          }
          
          @keyframes rotate {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          
          @keyframes cardAppear {
            0% { 
              transform: translateX(-200px);
              opacity: 0;
            }
            30% {
              transform: translateX(10px);
              opacity: 0.8;
            }
            100% { 
              transform: translateX(0);
              opacity: 1;
            }
          }
          
          .pricing-card {
            transform: perspective(1000px) rotateX(0) rotateY(0);
            transition: transform 0.3s ease-out;
          }
          
          .pricing-card:hover {
            transform: perspective(1000px) rotateX(5deg) rotateY(-5deg) scale(1.03);
          }
          
          .pricing-card:hover .particle {
            opacity: 1;
          }
          
          .particle {
            position: absolute;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            box-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
          }
          
          .particle:nth-child(1) {
            top: 20%;
            left: 30%;
            animation: float1 3s infinite alternate;
          }
          
          .particle:nth-child(2) {
            top: 70%;
            left: 20%;
            animation: float2 4s infinite alternate;
          }
          
          .particle:nth-child(3) {
            top: 40%;
            right: 30%;
            animation: float3 5s infinite alternate;
          }
          
          .particle:nth-child(4) {
            bottom: 30%;
            right: 20%;
            animation: float4 3.5s infinite alternate;
          }
          
          @keyframes float1 {
            0% { transform: translateY(0); }
            100% { transform: translateY(-15px) scale(0.8); }
          }
          
          @keyframes float2 {
            0% { transform: translateY(0); }
            100% { transform: translateY(-20px) scale(0.7); }
          }
          
          @keyframes float3 {
            0% { transform: translateY(0) translateX(0); }
            100% { transform: translateY(-10px) translateX(10px) scale(0.85); }
          }
          
          @keyframes float4 {
            0% { transform: translateY(0) translateX(0); }
            100% { transform: translateY(-15px) translateX(-10px) scale(0.9); }
          }
          
          .animated-border {
            position: relative;
            z-index: 1;
            transition: all 0.3s ease;
          }
          
          .animated-border:before {
            content: '';
            position: absolute;
            top: -2px;
            left: -2px;
            right: -2px;
            bottom: -2px;
            z-index: -1;
            border-radius: 0.375rem;
            border: 2px solid transparent;
            background: linear-gradient(90deg, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.2)) border-box;
            -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: destination-out;
            mask-composite: exclude;
            background-size: 400% 400%;
            opacity: 0;
            transition: opacity 0.3s ease;
          }
          
          .animated-border:hover:before {
            opacity: 1;
            animation: rotate 6s linear infinite;
          }
          
          .feature-badge {
            display: inline-block;
            background-color: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(24px);
            border-radius: 1rem;
            padding: 0.25rem 0.75rem;
            box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.3);
            cursor: pointer;
            transition: all 0.3s ease;
          }
          
          .feature-badge.active {
            background-color: white;
            color: #8A53FF;
            transform: scale(1.05);
          }
          
          .page-transition-enter {
            opacity: 0;
            transform: translateY(20px);
          }
          
          .page-transition-enter-active {
            opacity: 1;
            transform: translateY(0);
            transition: opacity 300ms, transform 300ms;
          }
          
          .page-transition-exit {
            opacity: 1;
          }
          
          .page-transition-exit-active {
            opacity: 0;
            transform: translateY(-20px);
            transition: opacity 300ms, transform 300ms;
          }
        `}
      </style>

      {currentPage === 'pricing' ? (
        <div className="min-h-screen flex items-center justify-center p-6 relative" style={{
          background: 'radial-gradient(circle at center, rgba(161, 84, 209, 1) 0%, rgba(90, 30, 156, 1) 40%, rgba(53, 16, 94, 1) 60%, rgba(24, 6, 45, 1) 90%)',
          backgroundSize: '200% 200%',
          boxShadow: 'inset 0 0 200px rgba(12, 3, 27, 0.8)',
          animation: 'gradientPulse 15s ease infinite'
        }}>
          <MatrixEffect />
          
          <div className="w-full max-w-6xl relative z-10">
            <div className="text-center mb-10">
              <p 
                className={`text-purple-200 mb-2 text-sm feature-badge ${badgeHovered ? 'active' : ''}`}
                onClick={handleBadgeClick}
                onMouseEnter={() => setBadgeHovered(true)}
                onMouseLeave={() => setBadgeHovered(false)}
                style={{ 
                  transition: 'all 0.3s ease'
                }}
              >
                Check Payment Security
              </p>
              <h1 className="text-4xl font-bold mb-2" style={{
                background: 'linear-gradient(to bottom, rgba(255, 255, 255, 1), rgba(200, 200, 200, 0.8))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                <span>Fuchsia</span>
                <span> Pricing Plans</span>
              </h1>
              <p className="text-gray-300 text-sm">
                Start automation and track your business improvement with Fuchsia affordable pricing plans
              </p>
            </div>

            <div className="flex justify-center mb-10">
              <div className="bg-purple-900/50 rounded-full p-1 inline-flex overflow-hidden" style={{ backdropFilter: 'blur(24px)' }}>
                <AnimatedButton
                  className={`px-4 py-1 rounded-full text-sm ${
                    billingPeriod === 'monthly'
                      ? 'text-white'
                      : 'text-gray-300'
                  }`}
                  style={billingPeriod === 'monthly' ? {
                    background: 'linear-gradient(90deg, rgba(108, 99, 255, 1) 0%, rgba(138, 83, 255, 1) 100%)'
                  } : {}}
                  onClick={() => setBillingPeriod('monthly')}
                >
                  Monthly
                </AnimatedButton>
                <AnimatedButton
                  className={`px-4 py-1 rounded-full text-sm ${
                    billingPeriod === 'yearly'
                      ? 'text-white'
                      : 'text-gray-300'
                  }`}
                  style={billingPeriod === 'yearly' ? {
                    background: 'linear-gradient(90deg, rgba(108, 99, 255, 1) 0%, rgba(138, 83, 255, 1) 100%)'
                  } : {}}
                  onClick={() => setBillingPeriod('yearly')}
                >
                  Yearly
                </AnimatedButton>
              </div>
            </div>

            <div className="pricing-container gap-6 w-full">
              {/* Starter Plan */}
              <TiltCard 
                className="rounded-xl border border-purple-800 p-6 flex flex-col relative overflow-hidden pricing-card"
                style={{
                  background: 'rgba(44, 8, 82, 0.8)',
                  backdropFilter: 'blur(24px)',
                  boxShadow: 'inset 0 1px 3px rgba(255, 255, 255, 0.2)'
                }}
              >
                <h2 className="text-xl font-bold mb-4" style={{
                  background: 'linear-gradient(to bottom, rgba(255, 255, 255, 1), rgba(200, 200, 200, 0.8))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>Starter</h2>
                
                <div className="flex items-end mb-4">
                  <span className="text-5xl font-bold" style={{
                    background: 'linear-gradient(to bottom, rgba(255, 255, 255, 1), rgba(200, 200, 200, 0.8))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>$0.00</span>
                  <span className="text-gray-400 ml-1 mb-1">/{billingPeriod === 'monthly' ? 'month' : 'year'}</span>
                </div>
                
                <p className="text-gray-300 text-sm mb-6">
                  Great start or trying out Fuchsia automation for individuals
                </p>
                
                <AnimatedButton className="mt-auto bg-transparent text-white rounded-md py-2 mb-6 animated-border" style={{
                  background: 'linear-gradient(rgba(255, 255, 255, 0.05), transparent)',
                  boxShadow: 'inset 0 8px 24px rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(24px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  Start for free
                </AnimatedButton>
                
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-purple-300 mr-2">•</span>
                    <span className="text-gray-300 text-sm">Up to 5 drafts</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-300 mr-2">•</span>
                    <span className="text-gray-300 text-sm">Publishing 15 posts monthly</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-300 mr-2">•</span>
                    <span className="text-gray-300 text-sm">Standard Customer Support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-300 mr-2">•</span>
                    <span className="text-gray-300 text-sm">Connect 1 account</span>
                  </li>
                </ul>
              </TiltCard>

              {/* Professional Plan */}
              <TiltCard 
                className="rounded-xl p-6 flex flex-col relative overflow-hidden shadow-lg pricing-card"
                style={{
                  background: 'rgba(44, 8, 82, 0.8)',
                  backdropFilter: 'blur(24px)',
                  border: '1px solid transparent',
                  boxShadow: '0 0 20px rgba(125, 64, 215, 0.5), 0 0 40px rgba(125, 64, 215, 0.2), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
                }}
              >
                <h2 className="text-xl font-bold mb-4" style={{
                  background: 'linear-gradient(to bottom, rgba(255, 255, 255, 1), rgba(200, 200, 200, 0.8))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>Professional</h2>
                
                <div className="flex items-end mb-4">
                  <span className="text-5xl font-bold" style={{
                    background: 'linear-gradient(to bottom, rgba(255, 255, 255, 1), rgba(200, 200, 200, 0.8))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>{billingPeriod === 'monthly' ? '$89.00' : '$71.20'}</span>
                  <span className="text-gray-400 ml-1 mb-1">/{billingPeriod === 'monthly' ? 'month' : 'year'}</span>
                </div>
                
                <p className="text-gray-300 text-sm mb-6">
                  Great start or trying out Fuchsia automation for individuals
                </p>
                
                <AnimatedButton className="mt-auto text-white rounded-md py-2 mb-6 animated-border" style={{
                  background: 'linear-gradient(90deg, rgba(108, 99, 255, 1) 0%, rgba(138, 83, 255, 1) 100%)',
                  boxShadow: '0 0 15px rgba(138, 83, 255, 0.5), inset 0 0 8px rgba(255, 255, 255, 0.5)'
                }}>
                  Get started
                </AnimatedButton>
                
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-purple-300 mr-2">•</span>
                    <span className="text-gray-300 text-sm">Unlimited drafts</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-300 mr-2">•</span>
                    <span className="text-gray-300 text-sm">Unlimited posts, threads</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-300 mr-2">•</span>
                    <span className="text-gray-300 text-sm">Unlimited social media profiles</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-300 mr-2">•</span>
                    <span className="text-gray-300 text-sm">Detailed metrics</span>
                  </li>
                </ul>
              </TiltCard>

              {/* Agency/Team Plan */}
              <TiltCard 
                className="rounded-xl border border-purple-800 p-6 flex flex-col relative overflow-hidden pricing-card"
                style={{
                  background: 'rgba(44, 8, 82, 0.8)',
                  backdropFilter: 'blur(24px)',
                  boxShadow: 'inset 0 1px 3px rgba(255, 255, 255, 0.2)'
                }}
              >
                <h2 className="text-xl font-bold mb-4" style={{
                  background: 'linear-gradient(to bottom, rgba(255, 255, 255, 1), rgba(200, 200, 200, 0.8))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>Agency/Team</h2>
                
                <div className="flex items-end mb-4 relative">
                  <span className="text-5xl font-bold" style={{
                    background: 'linear-gradient(to bottom, rgba(255, 255, 255, 1), rgba(200, 200, 200, 0.8))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>{billingPeriod === 'monthly' ? '$250.00' : '$200.00'}</span>
                  <span className="text-gray-400 ml-1 mb-1">/{billingPeriod === 'monthly' ? 'month' : 'year'}</span>
                  
                  {/* 20% OFF Badge moved near price */}
                  {billingPeriod === 'yearly' && (
                    <div style={{
                      position: 'absolute',
                      top: '-12px',
                      right: '-12px',
                      background: 'linear-gradient(90deg, #ff3838, #ff5151)',
                      color: 'white',
                      fontSize: '0.7rem',
                      fontWeight: 'bold',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '1rem',
                      boxShadow: '0 0 15px rgba(255, 50, 50, 0.7)',
                      zIndex: 10,
                      letterSpacing: '0.5px'
                    }}>20% OFF</div>
                  )}
                </div>
                
                <p className="text-gray-300 text-sm mb-6">
                  Great start or trying out Fuchsia automation for individuals
                </p>
                
                <AnimatedButton className="mt-auto bg-transparent text-white rounded-md py-2 mb-6 animated-border" style={{
                  background: 'linear-gradient(rgba(255, 255, 255, 0.05), transparent)',
                  boxShadow: 'inset 0 8px 24px rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(24px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  Contact us
                </AnimatedButton>
                
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-purple-300 mr-2">•</span>
                    <span className="text-gray-300 text-sm">Unlimited drafts Pro</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-300 mr-2">•</span>
                    <span className="text-gray-300 text-sm">Up to 10 team members</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-300 mr-2">•</span>
                    <span className="text-gray-300 text-sm">Zapier integration</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-300 mr-2">•</span>
                    <span className="text-gray-300 text-sm">Training custom AI</span>
                  </li>
                </ul>
              </TiltCard>
            </div>
          </div>
        </div>
      ) : (
        <PaymentSecurityPage onBackToPricing={() => setCurrentPage('pricing')} />
      )}
    </div>
  );
};

export default App;