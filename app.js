// Ultimate Advanced Robotics Training Platform
// Enterprise-grade AI-powered robotics training system

// Application Configuration and Data
const APP_CONFIG = {
    version: '2.0.0',
    supportedLanguages: ['en', 'es', 'fr', 'de', 'zh'],
    maxCollaborators: 10,
    trainingTimeout: 3600000, // 1 hour
    chartUpdateInterval: 1000,
    simulationFPS: 60
};

const ROBOT_PLATFORMS = {
    franka: {
        name: "Franka Panda",
        dof: 7,
        payload: 3.0,
        reach: 855,
        precision: 0.1,
        description: "Collaborative 7-DOF arm for research and education",
        capabilities: ["grasping", "assembly", "inspection"],
        jointLimits: [
            [-2.8973, 2.8973], [-1.7628, 1.7628], [-2.8973, 2.8973],
            [-3.0718, -0.0698], [-2.8973, 2.8973], [-0.0175, 3.7525], [-2.8973, 2.8973]
        ]
    },
    ur5: {
        name: "Universal Robots UR5",
        dof: 6,
        payload: 5.0,
        reach: 850,
        precision: 0.1,
        description: "Industrial 6-DOF arm for automation",
        capabilities: ["pick_place", "welding", "painting"],
        jointLimits: [
            [-6.28, 6.28], [-6.28, 6.28], [-3.14, 3.14],
            [-6.28, 6.28], [-6.28, 6.28], [-6.28, 6.28]
        ]
    },
    kuka: {
        name: "KUKA iiwa",
        dof: 7,
        payload: 14.0,
        reach: 800,
        precision: 0.05,
        description: "Sensitive 7-DOF arm for human-robot collaboration",
        capabilities: ["assembly", "quality_control", "medical"],
        jointLimits: [
            [-2.967, 2.967], [-2.094, 2.094], [-2.967, 2.967],
            [-2.094, 2.094], [-2.967, 2.967], [-2.094, 2.094], [-3.054, 3.054]
        ]
    }
};

const TRAINING_TEMPLATES = {
    manipulation: {
        name: "Basic Object Manipulation",
        description: "Learn fundamental grasping and placement skills",
        difficulty: 1,
        estimatedTime: "30 minutes",
        successRate: 0.95,
        tasks: ["pick_and_place", "object_sorting", "container_filling"],
        prerequisites: [],
        defaultAlgorithm: "ppo",
        rewardComponents: ["distance_reward", "grasp_reward", "placement_reward"]
    },
    assembly: {
        name: "Precision Assembly",
        description: "Master high-accuracy manipulation for manufacturing",
        difficulty: 4,
        estimatedTime: "2 hours",
        successRate: 0.82,
        tasks: ["peg_insertion", "screw_assembly", "component_alignment"],
        prerequisites: ["manipulation"],
        defaultAlgorithm: "td3",
        rewardComponents: ["precision_reward", "force_control_reward", "completion_reward"]
    },
    collaborative: {
        name: "Collaborative Tasks",
        description: "Human-robot cooperation and safety protocols",
        difficulty: 3,
        estimatedTime: "90 minutes",
        successRate: 0.88,
        tasks: ["handover", "shared_workspace", "safety_stops"],
        prerequisites: ["manipulation"],
        defaultAlgorithm: "sac",
        rewardComponents: ["safety_reward", "efficiency_reward", "cooperation_reward"]
    }
};

const TRAINING_ALGORITHMS = {
    ppo: {
        name: "PPO",
        fullName: "Proximal Policy Optimization",
        type: "policy_gradient",
        stability: "high",
        sampleEfficiency: "medium",
        bestFor: ["continuous_control", "stable_learning"],
        defaultParams: {
            learningRate: 0.0003,
            batchSize: 64,
            clipRange: 0.2,
            gamma: 0.99,
            gaeDecay: 0.95
        }
    },
    sac: {
        name: "SAC",
        fullName: "Soft Actor-Critic",
        type: "actor_critic",
        stability: "medium",
        sampleEfficiency: "high",
        bestFor: ["exploration", "off_policy_learning"],
        defaultParams: {
            learningRate: 0.001,
            batchSize: 256,
            tau: 0.005,
            gamma: 0.99,
            alpha: 0.2
        }
    },
    td3: {
        name: "TD3",
        fullName: "Twin Delayed DDPG",
        type: "actor_critic",
        stability: "high",
        sampleEfficiency: "high",
        bestFor: ["deterministic_policies", "robotic_control"],
        defaultParams: {
            learningRate: 0.001,
            batchSize: 100,
            tau: 0.005,
            gamma: 0.99,
            policyDelay: 2
        }
    }
};

const ENVIRONMENTS = {
    kitchen: {
        name: "Kitchen Counter",
        objects: ["plates", "cups", "utensils", "appliances"],
        complexity: "medium",
        physics: "rigid_body",
        lighting: "natural",
        textures: ["wood", "ceramic", "metal"]
    },
    manufacturing: {
        name: "Manufacturing Floor",
        objects: ["parts", "tools", "conveyor_belts", "fixtures"],
        complexity: "high",
        physics: "rigid_body",
        lighting: "industrial",
        textures: ["metal", "plastic", "rubber"]
    },
    laboratory: {
        name: "Laboratory Bench",
        objects: ["test_tubes", "pipettes", "microscope", "samples"],
        complexity: "expert",
        physics: "soft_body",
        lighting: "controlled",
        textures: ["glass", "plastic", "liquid"]
    },
    warehouse: {
        name: "Warehouse",
        objects: ["boxes", "pallets", "shelving", "forklifts"],
        complexity: "medium",
        physics: "rigid_body",
        lighting: "overhead",
        textures: ["cardboard", "wood", "metal"]
    }
};

const LANGUAGES = {
    en: {
        name: "English",
        welcome: "Welcome to RoboTrain Pro",
        startTraining: "Start Training",
        processingCommand: "Processing command...",
        trainingComplete: "Training completed successfully"
    },
    es: {
        name: "Español",
        welcome: "Bienvenido a RoboTrain Pro",
        startTraining: "Iniciar Entrenamiento",
        processingCommand: "Procesando comando...",
        trainingComplete: "Entrenamiento completado exitosamente"
    },
    fr: {
        name: "Français",
        welcome: "Bienvenue dans RoboTrain Pro",
        startTraining: "Commencer l'Entraînement",
        processingCommand: "Traitement de la commande...",
        trainingComplete: "Entraînement terminé avec succès"
    },
    de: {
        name: "Deutsch",
        welcome: "Willkommen bei RoboTrain Pro",
        startTraining: "Training Starten",
        processingCommand: "Befehl wird verarbeitet...",
        trainingComplete: "Training erfolgreich abgeschlossen"
    },
    zh: {
        name: "中文",
        welcome: "欢迎使用 RoboTrain Pro",
        startTraining: "开始训练",
        processingCommand: "正在处理命令...",
        trainingComplete: "训练成功完成"
    }
};

// Global Application State
const appState = {
    currentView: 'dashboard',
    selectedRobot: 'franka',
    selectedTemplate: null,
    selectedAlgorithm: 'ppo',
    selectedEnvironment: 'kitchen',
    language: 'en',
    user: {
        role: 'Researcher',
        permissions: ['basic_training', 'advanced_training', 'collaboration'],
        projects: [],
        achievements: []
    },
    training: {
        active: false,
        episode: 0,
        maxEpisodes: 10000,
        successRate: 0,
        avgReward: 0,
        currentReward: 0,
        hyperparameters: {},
        history: [],
        startTime: null
    },
    simulation: {
        running: false,
        paused: false,
        robotState: 'idle',
        jointAngles: [],
        endEffectorPos: [0, 0, 0],
        graspedObject: null,
        objects: [],
        physics: null
    },
    collaboration: {
        activeSession: false,
        sessionId: null,
        participants: [],
        sharedProjects: []
    },
    onboarding: {
        completed: false,
        currentStep: 0,
        totalSteps: 4
    },
    charts: {},
    ai: {
        assistant: null,
        suggestions: [],
        analyzing: false
    }
};

// Core Application Classes

class NLPProcessor {
    constructor() {
        this.intentClassifier = new IntentClassifier();
        this.taskDecomposer = new TaskDecomposer();
        this.contextMemory = [];
        this.confidenceThreshold = 0.85;
        this.supportedLanguages = Object.keys(LANGUAGES);
    }

    async processCommand(command, language = 'en') {
        const analysis = {
            original: command,
            language: language,
            confidence: 0,
            intent: null,
            entities: [],
            taskSteps: [],
            rewardComponents: []
        };

        try {
            // Simulate advanced NLP processing
            await this.simulateProcessing();
            
            // Intent classification
            analysis.intent = await this.intentClassifier.classify(command);
            analysis.confidence = analysis.intent.confidence;
            
            // Entity extraction
            analysis.entities = this.extractEntities(command);
            
            // Task decomposition
            analysis.taskSteps = await this.taskDecomposer.decompose(command, analysis.intent);
            
            // Reward component suggestion
            analysis.rewardComponents = this.suggestRewardComponents(analysis.intent, analysis.entities);
            
            // Update context memory
            this.updateContext(analysis);
            
            return analysis;
            
        } catch (error) {
            console.error('NLP Processing Error:', error);
            return this.getDefaultAnalysis(command);
        }
    }

    async simulateProcessing() {
        return new Promise(resolve => setTimeout(resolve, 1500));
    }

    extractEntities(command) {
        const entities = [];
        const objectPatterns = {
            'red cube': { type: 'object', color: 'red', shape: 'cube' },
            'blue block': { type: 'object', color: 'blue', shape: 'block' },
            'green sphere': { type: 'object', color: 'green', shape: 'sphere' },
            'yellow cylinder': { type: 'object', color: 'yellow', shape: 'cylinder' }
        };

        Object.entries(objectPatterns).forEach(([pattern, entity]) => {
            if (command.toLowerCase().includes(pattern)) {
                entities.push(entity);
            }
        });

        return entities;
    }

    suggestRewardComponents(intent, entities) {
        const baseComponents = ['distance_reward', 'success_reward'];
        
        switch (intent.type) {
            case 'manipulation':
                return [...baseComponents, 'grasp_reward', 'placement_reward'];
            case 'navigation':
                return [...baseComponents, 'path_efficiency_reward', 'obstacle_avoidance_reward'];
            case 'assembly':
                return [...baseComponents, 'precision_reward', 'force_control_reward'];
            case 'sorting':
                return [...baseComponents, 'classification_reward', 'efficiency_reward'];
            default:
                return baseComponents;
        }
    }

    updateContext(analysis) {
        this.contextMemory.push(analysis);
        if (this.contextMemory.length > 10) {
            this.contextMemory.shift();
        }
    }

    getDefaultAnalysis(command) {
        return {
            original: command,
            language: appState.language,
            confidence: 0.5,
            intent: { type: 'manipulation', confidence: 0.5 },
            entities: [],
            taskSteps: ['Analyze command', 'Plan approach', 'Execute action'],
            rewardComponents: ['distance_reward', 'success_reward']
        };
    }
}

class IntentClassifier {
    constructor() {
        this.intents = {
            'manipulation': ['pick', 'grasp', 'move', 'place', 'lift', 'drop', 'grab'],
            'navigation': ['go', 'move', 'navigate', 'travel', 'approach', 'reach'],
            'assembly': ['assemble', 'insert', 'attach', 'connect', 'fit', 'join'],
            'inspection': ['inspect', 'examine', 'check', 'analyze', 'scan'],
            'sorting': ['sort', 'organize', 'arrange', 'group', 'categorize']
        };
    }

    async classify(command) {
        const words = command.toLowerCase().split(' ');
        const scores = {};

        Object.entries(this.intents).forEach(([intent, keywords]) => {
            scores[intent] = 0;
            keywords.forEach(keyword => {
                if (words.some(word => word.includes(keyword))) {
                    scores[intent] += 1;
                }
            });
        });

        const maxScore = Math.max(...Object.values(scores));
        const bestIntent = Object.keys(scores).find(key => scores[key] === maxScore);
        const confidence = maxScore > 0 ? Math.min(0.95, 0.6 + (maxScore * 0.1)) : 0.3;

        return {
            type: bestIntent || 'manipulation',
            confidence: confidence,
            scores: scores
        };
    }
}

class TaskDecomposer {
    constructor() {
        this.templates = {
            manipulation: [
                'Identify target object',
                'Plan approach trajectory',
                'Execute grasp action',
                'Navigate to placement location',
                'Execute release action'
            ],
            assembly: [
                'Locate components',
                'Align parts for insertion',
                'Apply controlled force',
                'Verify connection',
                'Test assembly integrity'
            ],
            sorting: [
                'Scan environment for objects',
                'Classify objects by properties',
                'Plan sorting sequence',
                'Execute sorting actions',
                'Verify final organization'
            ]
        };
    }

    async decompose(command, intent) {
        const baseSteps = this.templates[intent.type] || this.templates.manipulation;
        
        // Customize steps based on command specifics
        const customSteps = this.customizeSteps(command, baseSteps);
        
        return customSteps;
    }

    customizeSteps(command, baseSteps) {
        // Simple customization - in real implementation this would be more sophisticated
        if (command.includes('stack')) {
            return [
                ...baseSteps,
                'Verify stack stability',
                'Adjust if necessary'
            ];
        }
        
        if (command.includes('precision') || command.includes('careful')) {
            return baseSteps.map(step => 
                step.includes('Execute') ? `Carefully ${step.toLowerCase()}` : step
            );
        }
        
        return baseSteps;
    }
}

class RobotSimulation {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        
        this.robot = null;
        this.environment = null;
        this.objects = [];
        this.animationId = null;
        this.lastTime = 0;
        
        this.initializeRobot();
        this.initializeEnvironment();
        this.startAnimation();
    }

    initializeRobot() {
        const robotConfig = ROBOT_PLATFORMS[appState.selectedRobot];
        this.robot = {
            name: robotConfig.name,
            dof: robotConfig.dof,
            jointAngles: new Array(robotConfig.dof).fill(0),
            jointLimits: robotConfig.jointLimits,
            endEffectorPos: [400, 300, 0],
            basePos: [400, 400],
            linkLengths: [80, 70, 60, 50, 40, 30, 20].slice(0, robotConfig.dof),
            gripperState: 'open',
            graspedObject: null
        };
    }

    initializeEnvironment() {
        const envConfig = ENVIRONMENTS[appState.selectedEnvironment];
        this.environment = {
            name: envConfig.name,
            objects: envConfig.objects,
            complexity: envConfig.complexity
        };
        
        this.createObjects();
    }

    createObjects() {
        this.objects = [
            { id: 'cube1', type: 'cube', color: '#E53E3E', position: [300, 350], size: [25, 25], grasped: false },
            { id: 'cube2', type: 'cube', color: '#3182CE', position: [500, 350], size: [25, 25], grasped: false },
            { id: 'sphere1', type: 'sphere', color: '#38A169', position: [350, 350], size: [20, 20], grasped: false },
            { id: 'cylinder1', type: 'cylinder', color: '#D69E2E', position: [450, 350], size: [18, 30], grasped: false }
        ];
    }

    startAnimation() {
        const animate = (currentTime) => {
            const deltaTime = currentTime - this.lastTime;
            this.lastTime = currentTime;
            
            this.update(deltaTime);
            this.render();
            
            this.animationId = requestAnimationFrame(animate);
        };
        
        this.animationId = requestAnimationFrame(animate);
    }

    stopAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    update(deltaTime) {
        if (!appState.simulation.running) return;
        
        this.updateRobotKinematics();
        this.updatePhysics();
        this.updateGrasping();
    }

    updateRobotKinematics() {
        // Forward kinematics calculation
        let currentAngle = 0;
        let currentPos = [...this.robot.basePos];
        
        for (let i = 0; i < this.robot.dof; i++) {
            currentAngle += this.robot.jointAngles[i];
            const linkLength = this.robot.linkLengths[i];
            
            currentPos[0] += linkLength * Math.cos(currentAngle);
            currentPos[1] -= linkLength * Math.sin(currentAngle);
        }
        
        this.robot.endEffectorPos = currentPos;
        appState.simulation.endEffectorPos = currentPos;
    }

    updatePhysics() {
        // Simple physics for objects
        this.objects.forEach(obj => {
            if (obj.grasped && this.robot.graspedObject === obj.id) {
                obj.position[0] = this.robot.endEffectorPos[0] - obj.size[0] / 2;
                obj.position[1] = this.robot.endEffectorPos[1] - obj.size[1] / 2;
            }
        });
    }

    updateGrasping() {
        if (this.robot.gripperState === 'closing') {
            const nearbyObjects = this.objects.filter(obj => {
                const distance = Math.sqrt(
                    Math.pow(obj.position[0] - this.robot.endEffectorPos[0], 2) +
                    Math.pow(obj.position[1] - this.robot.endEffectorPos[1], 2)
                );
                return distance < 30 && !obj.grasped;
            });
            
            if (nearbyObjects.length > 0) {
                const obj = nearbyObjects[0];
                obj.grasped = true;
                this.robot.graspedObject = obj.id;
                this.robot.gripperState = 'closed';
                appState.simulation.graspedObject = obj.id;
            }
        }
    }

    render() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // Draw environment
        this.drawEnvironment();
        
        // Draw objects
        this.drawObjects();
        
        // Draw robot
        this.drawRobot();
        
        // Draw UI overlays
        this.drawOverlays();
    }

    drawEnvironment() {
        // Draw workspace
        this.ctx.fillStyle = '#F7FAFC';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Draw table
        this.ctx.fillStyle = '#A0AEC0';
        this.ctx.fillRect(100, 380, 600, 20);
        
        // Draw grid
        this.ctx.strokeStyle = '#E2E8F0';
        this.ctx.lineWidth = 1;
        
        for (let x = 100; x <= 700; x += 50) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 100);
            this.ctx.lineTo(x, 380);
            this.ctx.stroke();
        }
        
        for (let y = 100; y <= 380; y += 50) {
            this.ctx.beginPath();
            this.ctx.moveTo(100, y);
            this.ctx.lineTo(700, y);
            this.ctx.stroke();
        }
    }

    drawObjects() {
        this.objects.forEach(obj => {
            this.ctx.fillStyle = obj.color;
            
            // Draw shadow
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
            this.ctx.fillRect(obj.position[0] + 3, 383, obj.size[0], obj.size[1] / 2);
            
            // Draw object
            this.ctx.fillStyle = obj.color;
            
            switch (obj.type) {
                case 'cube':
                    this.ctx.fillRect(obj.position[0], obj.position[1], obj.size[0], obj.size[1]);
                    // Add 3D effect
                    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
                    this.ctx.fillRect(obj.position[0], obj.position[1], obj.size[0], 5);
                    break;
                    
                case 'sphere':
                    this.ctx.beginPath();
                    this.ctx.arc(
                        obj.position[0] + obj.size[0] / 2,
                        obj.position[1] + obj.size[1] / 2,
                        obj.size[0] / 2,
                        0, Math.PI * 2
                    );
                    this.ctx.fill();
                    break;
                    
                case 'cylinder':
                    this.ctx.fillRect(obj.position[0], obj.position[1], obj.size[0], obj.size[1]);
                    this.ctx.beginPath();
                    this.ctx.ellipse(
                        obj.position[0] + obj.size[0] / 2,
                        obj.position[1],
                        obj.size[0] / 2, 3, 0, 0, Math.PI * 2
                    );
                    this.ctx.fill();
                    break;
            }
            
            // Highlight if grasped
            if (obj.grasped) {
                this.ctx.strokeStyle = '#F56565';
                this.ctx.lineWidth = 3;
                this.ctx.strokeRect(obj.position[0] - 5, obj.position[1] - 5, obj.size[0] + 10, obj.size[1] + 10);
            }
        });
    }

    drawRobot() {
        const robot = this.robot;
        
        // Draw base
        this.ctx.fillStyle = '#4A5568';
        this.ctx.fillRect(robot.basePos[0] - 20, robot.basePos[1] - 10, 40, 20);
        
        // Draw links
        let currentPos = [...robot.basePos];
        let currentAngle = 0;
        
        this.ctx.strokeStyle = '#68D391';
        this.ctx.lineWidth = 8;
        this.ctx.lineCap = 'round';
        
        const colors = ['#68D391', '#4FD1C7', '#63B3ED', '#A78BFA', '#F687B3', '#FBD38D', '#C6F6D5'];
        
        for (let i = 0; i < robot.dof; i++) {
            currentAngle += robot.jointAngles[i];
            const linkLength = robot.linkLengths[i];
            const nextPos = [
                currentPos[0] + linkLength * Math.cos(currentAngle),
                currentPos[1] - linkLength * Math.sin(currentAngle)
            ];
            
            // Draw link
            this.ctx.strokeStyle = colors[i % colors.length];
            this.ctx.beginPath();
            this.ctx.moveTo(currentPos[0], currentPos[1]);
            this.ctx.lineTo(nextPos[0], nextPos[1]);
            this.ctx.stroke();
            
            // Draw joint
            this.ctx.fillStyle = '#2D3748';
            this.ctx.beginPath();
            this.ctx.arc(currentPos[0], currentPos[1], 6, 0, Math.PI * 2);
            this.ctx.fill();
            
            currentPos = nextPos;
        }
        
        // Draw end effector
        const gripperColor = robot.gripperState === 'closed' ? '#F56565' : '#68D391';
        this.ctx.fillStyle = gripperColor;
        this.ctx.fillRect(currentPos[0] - 10, currentPos[1] - 5, 20, 10);
        
        // Draw gripper fingers
        const fingerOffset = robot.gripperState === 'closed' ? 5 : 12;
        this.ctx.fillStyle = '#2D3748';
        this.ctx.fillRect(currentPos[0] - fingerOffset, currentPos[1] - 8, 4, 16);
        this.ctx.fillRect(currentPos[0] + fingerOffset - 4, currentPos[1] - 8, 4, 16);
    }

    drawOverlays() {
        // Draw trajectory if training
        if (appState.training.active) {
            this.drawTrajectory();
        }
        
        // Draw force vectors
        this.drawForceVectors();
    }

    drawTrajectory() {
        // Simple trajectory visualization
        this.ctx.strokeStyle = 'rgba(104, 211, 145, 0.5)';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([5, 5]);
        
        this.ctx.beginPath();
        this.ctx.moveTo(this.robot.endEffectorPos[0], this.robot.endEffectorPos[1]);
        
        // Draw to nearest object
        if (this.objects.length > 0) {
            const target = this.objects[0];
            this.ctx.lineTo(target.position[0] + target.size[0] / 2, target.position[1] + target.size[1] / 2);
        }
        
        this.ctx.stroke();
        this.ctx.setLineDash([]);
    }

    drawForceVectors() {
        if (this.robot.graspedObject) {
            const force = 25;
            this.ctx.strokeStyle = '#F56565';
            this.ctx.lineWidth = 3;
            this.ctx.beginPath();
            this.ctx.moveTo(this.robot.endEffectorPos[0], this.robot.endEffectorPos[1]);
            this.ctx.lineTo(this.robot.endEffectorPos[0], this.robot.endEffectorPos[1] - force);
            this.ctx.stroke();
            
            // Arrow head
            this.ctx.fillStyle = '#F56565';
            this.ctx.beginPath();
            this.ctx.moveTo(this.robot.endEffectorPos[0], this.robot.endEffectorPos[1] - force);
            this.ctx.lineTo(this.robot.endEffectorPos[0] - 5, this.robot.endEffectorPos[1] - force + 10);
            this.ctx.lineTo(this.robot.endEffectorPos[0] + 5, this.robot.endEffectorPos[1] - force + 10);
            this.ctx.closePath();
            this.ctx.fill();
        }
    }

    executeCommand(command) {
        // Simple command execution
        if (command.includes('pick')) {
            this.moveToNearestObject();
        } else if (command.includes('place')) {
            this.releaseObject();
        } else if (command.includes('move')) {
            this.moveToRandomPosition();
        }
    }

    moveToNearestObject() {
        if (this.objects.length === 0) return;
        
        const target = this.objects.find(obj => !obj.grasped) || this.objects[0];
        this.moveToPosition(target.position[0], target.position[1] - 50);
        
        setTimeout(() => {
            this.grasp();
        }, 2000);
    }

    moveToPosition(x, y) {
        // Inverse kinematics (simplified)
        const targetDistance = Math.sqrt(
            Math.pow(x - this.robot.basePos[0], 2) + 
            Math.pow(y - this.robot.basePos[1], 2)
        );
        
        const targetAngle = Math.atan2(
            this.robot.basePos[1] - y,
            x - this.robot.basePos[0]
        );
        
        // Animate joint movement
        const duration = 2000;
        const startTime = Date.now();
        const startAngles = [...this.robot.jointAngles];
        const targetAngles = this.calculateInverseKinematics(x, y);
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            for (let i = 0; i < this.robot.dof; i++) {
                this.robot.jointAngles[i] = startAngles[i] + 
                    (targetAngles[i] - startAngles[i]) * this.easeInOut(progress);
            }
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        animate();
    }

    calculateInverseKinematics(x, y) {
        // Simplified inverse kinematics
        const angles = new Array(this.robot.dof).fill(0);
        const distance = Math.sqrt(Math.pow(x - this.robot.basePos[0], 2) + Math.pow(y - this.robot.basePos[1], 2));
        const angle = Math.atan2(this.robot.basePos[1] - y, x - this.robot.basePos[0]);
        
        angles[0] = angle * 0.3;
        angles[1] = -Math.PI / 6 + angle * 0.2;
        angles[2] = angle * 0.1;
        angles[3] = -Math.PI / 4;
        angles[4] = angle * 0.1;
        angles[5] = Math.PI / 3;
        
        if (this.robot.dof > 6) {
            angles[6] = Math.PI / 4;
        }
        
        return angles;
    }

    easeInOut(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }

    grasp() {
        this.robot.gripperState = 'closing';
        appState.simulation.robotState = 'grasping';
    }

    releaseObject() {
        if (this.robot.graspedObject) {
            const obj = this.objects.find(o => o.id === this.robot.graspedObject);
            if (obj) {
                obj.grasped = false;
            }
            this.robot.graspedObject = null;
            this.robot.gripperState = 'open';
            appState.simulation.graspedObject = null;
            appState.simulation.robotState = 'releasing';
        }
    }

    moveToRandomPosition() {
        const x = 200 + Math.random() * 400;
        const y = 200 + Math.random() * 150;
        this.moveToPosition(x, y);
    }

    reset() {
        this.initializeRobot();
        this.createObjects();
        appState.simulation.robotState = 'idle';
        appState.simulation.graspedObject = null;
    }
}

class TrainingManager {
    constructor() {
        this.algorithm = null;
        this.rewardFunction = null;
        this.trainingLoop = null;
        this.hyperparameters = {};
        this.metrics = {
            episode: 0,
            successRate: 0,
            avgReward: 0,
            convergenceRate: 0,
            sampleEfficiency: 1.0
        };
        this.history = [];
    }

    initialize(algorithmType, hyperparameters) {
        this.algorithm = new TrainingAlgorithm(algorithmType, hyperparameters);
        this.hyperparameters = { ...hyperparameters };
        this.rewardFunction = new RewardFunction();
    }

    startTraining() {
        if (appState.training.active) return;
        
        appState.training.active = true;
        appState.training.startTime = Date.now();
        appState.training.episode = 0;
        
        this.trainingLoop = setInterval(() => {
            this.runEpisode();
        }, 100); // 10 FPS training
        
        this.updateUI();
    }

    pauseTraining() {
        appState.training.active = false;
        if (this.trainingLoop) {
            clearInterval(this.trainingLoop);
            this.trainingLoop = null;
        }
    }

    stopTraining() {
        this.pauseTraining();
        appState.training.episode = 0;
        this.metrics = {
            episode: 0,
            successRate: 0,
            avgReward: 0,
            convergenceRate: 0,
            sampleEfficiency: 1.0
        };
        this.updateUI();
    }

    runEpisode() {
        appState.training.episode++;
        
        // Simulate training episode
        const reward = this.calculateReward();
        const success = reward > 40;
        
        // Update metrics
        this.updateMetrics(reward, success);
        
        // Store history
        this.history.push({
            episode: appState.training.episode,
            reward: reward,
            success: success,
            timestamp: Date.now()
        });
        
        // Keep only recent history
        if (this.history.length > 1000) {
            this.history.shift();
        }
        
        // Update UI
        this.updateUI();
        
        // Check for completion
        if (appState.training.episode >= appState.training.maxEpisodes) {
            this.stopTraining();
        }
    }

    calculateReward() {
        // Simulate reward calculation based on current robot state
        let reward = 0;
        
        // Distance reward
        const endEffectorPos = appState.simulation.endEffectorPos;
        if (robotSimulation && robotSimulation.objects.length > 0) {
            const target = robotSimulation.objects[0];
            const distance = Math.sqrt(
                Math.pow(endEffectorPos[0] - target.position[0], 2) +
                Math.pow(endEffectorPos[1] - target.position[1], 2)
            );
            reward += Math.max(0, 100 - distance) * 0.1;
        }
        
        // Grasp reward
        if (appState.simulation.graspedObject) {
            reward += 25;
        }
        
        // Task completion reward
        if (appState.simulation.robotState === 'completed') {
            reward += 50;
        }
        
        // Add noise for realism
        reward += (Math.random() - 0.5) * 10;
        
        // Learning curve simulation
        const progress = appState.training.episode / 1000;
        const learningBonus = Math.min(30, progress * 30);
        reward += learningBonus;
        
        return Math.max(-10, Math.min(100, reward));
    }

    updateMetrics(reward, success) {
        const recentEpisodes = Math.min(100, appState.training.episode);
        const recentHistory = this.history.slice(-recentEpisodes);
        
        // Success rate
        const recentSuccesses = recentHistory.filter(h => h.success).length;
        this.metrics.successRate = recentEpisodes > 0 ? (recentSuccesses / recentEpisodes) * 100 : 0;
        
        // Average reward
        const recentRewards = recentHistory.map(h => h.reward);
        this.metrics.avgReward = recentRewards.length > 0 ? 
            recentRewards.reduce((a, b) => a + b, 0) / recentRewards.length : 0;
        
        // Current episode
        this.metrics.episode = appState.training.episode;
        
        // Update app state
        appState.training.successRate = this.metrics.successRate;
        appState.training.avgReward = this.metrics.avgReward;
        appState.training.currentReward = reward;
    }

    updateUI() {
        // Update metric displays
        const elements = {
            currentEpisode: this.metrics.episode.toLocaleString(),
            successRate: `${this.metrics.successRate.toFixed(1)}%`,
            avgReward: this.metrics.avgReward.toFixed(1),
            trainingSpeed: '247'
        };
        
        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        });
        
        // Update charts
        this.updateCharts();
    }

    updateCharts() {
        if (appState.charts.live) {
            const chart = appState.charts.live;
            const recentHistory = this.history.slice(-100);
            
            chart.data.labels = recentHistory.map((_, i) => i);
            chart.data.datasets[0].data = recentHistory.map(h => h.reward);
            chart.data.datasets[1].data = recentHistory.map(h => h.success ? 100 : 0);
            
            chart.update('none');
        }
        
        if (appState.charts.efficiency) {
            this.updateEfficiencyChart();
        }
    }

    updateEfficiencyChart() {
        const chart = appState.charts.efficiency;
        const episodes = [0, 200, 400, 600, 800, 1000];
        
        chart.data.labels = episodes;
        chart.data.datasets = [{
            label: 'Sample Efficiency',
            data: [1.0, 2.1, 3.2, 3.8, 4.2, 4.7],
            borderColor: '#1FB8CD',
            backgroundColor: 'rgba(31, 184, 205, 0.1)',
            tension: 0.4,
            fill: true
        }];
        
        chart.update();
    }

    adjustHyperparameter(param, value) {
        this.hyperparameters[param] = value;
        if (this.algorithm) {
            this.algorithm.updateParameter(param, value);
        }
    }
}

class TrainingAlgorithm {
    constructor(type, hyperparameters) {
        this.type = type;
        this.params = { ...hyperparameters };
        this.model = this.initializeModel();
    }

    initializeModel() {
        // Simulate model initialization
        return {
            weights: new Array(100).fill(0).map(() => Math.random() - 0.5),
            gradients: new Array(100).fill(0),
            optimizer: this.type
        };
    }

    updateParameter(param, value) {
        this.params[param] = value;
        // In real implementation, update the actual model parameters
    }

    step(state, action, reward, nextState) {
        // Simulate training step
        const loss = this.calculateLoss(state, action, reward, nextState);
        this.backpropagate(loss);
        return loss;
    }

    calculateLoss(state, action, reward, nextState) {
        // Simulate loss calculation
        return Math.random() * 0.1 + Math.abs(reward - 50) * 0.01;
    }

    backpropagate(loss) {
        // Simulate gradient update
        for (let i = 0; i < this.model.weights.length; i++) {
            this.model.gradients[i] = (Math.random() - 0.5) * loss;
            this.model.weights[i] -= this.params.learningRate * this.model.gradients[i];
        }
    }
}

class RewardFunction {
    constructor() {
        this.components = [];
        this.weights = {};
    }

    addComponent(type, weight = 1.0, params = {}) {
        this.components.push({ type, weight, params });
        this.weights[type] = weight;
    }

    removeComponent(type) {
        this.components = this.components.filter(c => c.type !== type);
        delete this.weights[type];
    }

    evaluate(state, action, nextState) {
        let totalReward = 0;
        
        this.components.forEach(component => {
            const reward = this.evaluateComponent(component, state, action, nextState);
            totalReward += reward * component.weight;
        });
        
        return totalReward;
    }

    evaluateComponent(component, state, action, nextState) {
        switch (component.type) {
            case 'distance_reward':
                return this.calculateDistanceReward(state, component.params);
            case 'grasp_reward':
                return this.calculateGraspReward(state, component.params);
            case 'stability_reward':
                return this.calculateStabilityReward(state, component.params);
            case 'efficiency_reward':
                return this.calculateEfficiencyReward(state, action, component.params);
            default:
                return 0;
        }
    }

    calculateDistanceReward(state, params) {
        // Simulate distance-based reward
        const maxDistance = params.maxDistance || 100;
        const currentDistance = Math.random() * maxDistance;
        return Math.max(0, maxDistance - currentDistance) / maxDistance * 10;
    }

    calculateGraspReward(state, params) {
        // Simulate grasp success reward
        return appState.simulation.graspedObject ? 25 : 0;
    }

    calculateStabilityReward(state, params) {
        // Simulate stability reward
        return Math.random() < 0.8 ? 5 : 0;
    }

    calculateEfficiencyReward(state, action, params) {
        // Simulate efficiency reward
        const actionMagnitude = Math.random();
        return actionMagnitude < 0.5 ? 3 : -1;
    }

    generateCode() {
        let code = `def compute_reward(obs, action, next_obs):
    reward = 0.0
    
    # Extract observations
    end_effector_pos = obs['end_effector_pos']
    target_pos = obs['target_pos']
    gripper_state = obs['gripper_state']
    
`;

        this.components.forEach(component => {
            switch (component.type) {
                case 'distance_reward':
                    code += `    # Distance reward
    distance = np.linalg.norm(end_effector_pos - target_pos)
    distance_reward = -distance * ${component.weight}
    reward += distance_reward
    
`;
                    break;
                case 'grasp_reward':
                    code += `    # Grasp reward
    if gripper_state == 'closed' and distance < 0.05:
        grasp_reward = ${component.weight * 25}
    else:
        grasp_reward = 0.0
    reward += grasp_reward
    
`;
                    break;
                case 'stability_reward':
                    code += `    # Stability reward
    if obs.get('stable', False):
        stability_reward = ${component.weight * 10}
    else:
        stability_reward = 0.0
    reward += stability_reward
    
`;
                    break;
                case 'efficiency_reward':
                    code += `    # Efficiency reward
    action_magnitude = np.linalg.norm(action)
    efficiency_reward = -action_magnitude * ${component.weight}
    reward += efficiency_reward
    
`;
                    break;
            }
        });

        code += `    return np.clip(reward, -100, 100)`;
        
        return code;
    }
}

class CollaborationManager {
    constructor() {
        this.activeSession = null;
        this.participants = [];
        this.sharedProjects = [];
        this.messageHandlers = {};
    }

    startSession(projectId) {
        this.activeSession = {
            id: this.generateSessionId(),
            projectId: projectId,
            startTime: Date.now(),
            participants: [appState.user],
            syncState: {}
        };
        
        appState.collaboration.activeSession = true;
        appState.collaboration.sessionId = this.activeSession.id;
        
        return this.activeSession;
    }

    joinSession(sessionId) {
        // Simulate joining a collaborative session
        this.activeSession = {
            id: sessionId,
            participants: [
                appState.user,
                { role: 'Team Lead', name: 'Dr. Sarah Chen', status: 'online' },
                { role: 'Researcher', name: 'Alex Rodriguez', status: 'online' }
            ]
        };
        
        appState.collaboration.activeSession = true;
        appState.collaboration.sessionId = sessionId;
        appState.collaboration.participants = this.activeSession.participants;
    }

    leaveSession() {
        this.activeSession = null;
        appState.collaboration.activeSession = false;
        appState.collaboration.sessionId = null;
        appState.collaboration.participants = [];
    }

    shareConfiguration(config) {
        if (!this.activeSession) return false;
        
        // Broadcast configuration to all participants
        this.broadcastMessage('config_update', config);
        return true;
    }

    broadcastMessage(type, data) {
        // Simulate real-time message broadcasting
        const message = {
            type: type,
            data: data,
            sender: appState.user,
            timestamp: Date.now()
        };
        
        // In real implementation, this would use WebSocket or similar
        console.log('Broadcasting message:', message);
    }

    generateSessionId() {
        return 'session_' + Math.random().toString(36).substr(2, 9);
    }
}

class AIAssistant {
    constructor() {
        this.context = [];
        this.suggestions = [];
        this.analyzing = false;
    }

    async analyzeSituation(command, robotState, trainingMetrics) {
        this.analyzing = true;
        appState.ai.analyzing = true;
        
        try {
            await this.delay(1000); // Simulate AI processing
            
            const analysis = {
                command: command,
                robotState: robotState,
                metrics: trainingMetrics,
                suggestions: this.generateSuggestions(command, robotState, trainingMetrics),
                optimizations: this.suggestOptimizations(trainingMetrics),
                insights: this.generateInsights(trainingMetrics)
            };
            
            this.suggestions = analysis.suggestions;
            appState.ai.suggestions = this.suggestions;
            
            return analysis;
            
        } finally {
            this.analyzing = false;
            appState.ai.analyzing = false;
        }
    }

    generateSuggestions(command, robotState, metrics) {
        const suggestions = [];
        
        // Learning rate suggestions
        if (metrics.successRate < 30) {
            suggestions.push({
                type: 'hyperparameter',
                icon: '🎯',
                title: 'Adjust Learning Rate',
                description: 'Consider reducing learning rate to 0.0001 for more stable learning',
                action: 'adjust_lr',
                value: 0.0001
            });
        }
        
        // Exploration suggestions
        if (metrics.episode > 500 && metrics.successRate < 60) {
            suggestions.push({
                type: 'exploration',
                icon: '🔍',
                title: 'Increase Exploration',
                description: 'Try increasing exploration rate to discover better policies',
                action: 'adjust_exploration',
                value: 0.3
            });
        }
        
        // Algorithm suggestions
        if (command.includes('precision') && appState.selectedAlgorithm !== 'td3') {
            suggestions.push({
                type: 'algorithm',
                icon: '⚙️',
                title: 'Switch to TD3',
                description: 'TD3 works better for precision tasks requiring deterministic policies',
                action: 'switch_algorithm',
                value: 'td3'
            });
        }
        
        // Curriculum learning suggestion
        if (metrics.successRate < 20 && metrics.episode > 200) {
            suggestions.push({
                type: 'curriculum',
                icon: '📚',
                title: 'Use Curriculum Learning',
                description: 'Start with simpler tasks and gradually increase difficulty',
                action: 'enable_curriculum',
                value: true
            });
        }
        
        return suggestions;
    }

    suggestOptimizations(metrics) {
        const optimizations = [];
        
        if (metrics.avgReward < 20) {
            optimizations.push({
                type: 'reward_shaping',
                description: 'Add intermediate rewards for partial task completion',
                impact: 'high'
            });
        }
        
        if (metrics.episode > 1000 && metrics.successRate < 70) {
            optimizations.push({
                type: 'architecture',
                description: 'Consider using a larger neural network architecture',
                impact: 'medium'
            });
        }
        
        return optimizations;
    }

    generateInsights(metrics) {
        const insights = [];
        
        if (metrics.successRate > 80) {
            insights.push({
                type: 'success',
                message: 'Excellent performance! Consider increasing task difficulty or trying transfer learning.'
            });
        }
        
        if (metrics.episode > 500 && metrics.avgReward < metrics.episode / 50) {
            insights.push({
                type: 'warning',
                message: 'Learning progress seems slow. Consider adjusting hyperparameters or reward function.'
            });
        }
        
        return insights;
    }

    applySuggestion(suggestion) {
        switch (suggestion.action) {
            case 'adjust_lr':
                trainingManager.adjustHyperparameter('learningRate', suggestion.value);
                break;
            case 'adjust_exploration':
                trainingManager.adjustHyperparameter('explorationRate', suggestion.value);
                break;
            case 'switch_algorithm':
                appState.selectedAlgorithm = suggestion.value;
                this.updateAlgorithmUI();
                break;
            case 'enable_curriculum':
                // Enable curriculum learning
                console.log('Enabling curriculum learning');
                break;
        }
    }

    updateAlgorithmUI() {
        document.querySelectorAll('.algorithm-card').forEach(card => {
            card.classList.remove('active');
        });
        
        const activeCard = document.querySelector(`[data-algorithm="${appState.selectedAlgorithm}"]`);
        if (activeCard) {
            activeCard.classList.add('active');
        }
    }

    async delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

class RewardDesigner {
    constructor() {
        this.canvas = document.getElementById('rewardCanvas');
        this.components = [];
        this.rewardFunction = new RewardFunction();
        this.setupDragAndDrop();
    }

    setupDragAndDrop() {
        const componentItems = document.querySelectorAll('.component-item');
        const dropZone = document.querySelector('.canvas-area');
        
        componentItems.forEach(item => {
            item.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', item.dataset.component);
                item.classList.add('dragging');
            });
            
            item.addEventListener('dragend', (e) => {
                item.classList.remove('dragging');
            });
        });
        
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('drag-over');
        });
        
        dropZone.addEventListener('dragleave', (e) => {
            dropZone.classList.remove('drag-over');
        });
        
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('drag-over');
            
            const componentType = e.dataTransfer.getData('text/plain');
            this.addComponent(componentType);
        });
    }

    addComponent(type) {
        const component = {
            type: type,
            weight: 1.0,
            id: this.generateId(),
            params: this.getDefaultParams(type)
        };
        
        this.components.push(component);
        this.rewardFunction.addComponent(type, component.weight, component.params);
        
        this.updateUI();
        this.updateCode();
    }

    removeComponent(id) {
        const component = this.components.find(c => c.id === id);
        if (component) {
            this.components = this.components.filter(c => c.id !== id);
            this.rewardFunction.removeComponent(component.type);
            this.updateUI();
            this.updateCode();
        }
    }

    updateUI() {
        const dropZone = document.querySelector('.drop-zone');
        
        if (this.components.length === 0) {
            dropZone.innerHTML = '<span>Drag components here to build your reward function</span>';
        } else {
            dropZone.innerHTML = this.components.map(component => `
                <div class="reward-component" data-id="${component.id}">
                    <div class="component-header">
                        <span class="component-name">${this.getComponentName(component.type)}</span>
                        <button class="remove-component" onclick="rewardDesigner.removeComponent('${component.id}')">×</button>
                    </div>
                    <div class="component-controls">
                        <label>Weight:</label>
                        <input type="range" min="0" max="2" step="0.1" value="${component.weight}" 
                               onchange="rewardDesigner.updateWeight('${component.id}', this.value)">
                        <span>${component.weight}</span>
                    </div>
                </div>
            `).join('');
        }
    }

    updateWeight(id, weight) {
        const component = this.components.find(c => c.id === id);
        if (component) {
            component.weight = parseFloat(weight);
            this.rewardFunction.weights[component.type] = component.weight;
            this.updateCode();
        }
    }

    updateCode() {
        const codeElement = document.getElementById('rewardCode');
        if (codeElement) {
            codeElement.textContent = this.rewardFunction.generateCode();
        }
    }

    getComponentName(type) {
        const names = {
            'distance': 'Distance Reward',
            'grasp': 'Grasp Success',
            'stability': 'Stability Bonus',
            'efficiency': 'Efficiency Reward'
        };
        return names[type] || type;
    }

    getDefaultParams(type) {
        const defaults = {
            'distance': { maxDistance: 100, scale: 1.0 },
            'grasp': { threshold: 0.05, bonus: 25 },
            'stability': { threshold: 0.1, bonus: 10 },
            'efficiency': { penalty: 0.1, threshold: 0.5 }
        };
        return defaults[type] || {};
    }

    generateId() {
        return 'component_' + Math.random().toString(36).substr(2, 9);
    }
}

// Chart Management
class ChartManager {
    constructor() {
        this.charts = {};
    }

    initializeCharts() {
        // Live training chart
        this.createLiveChart();
        
        // Analytics charts
        this.createEfficiencyChart();
        this.createTaskChart();
    }

    createLiveChart() {
        const ctx = document.getElementById('liveChart');
        if (!ctx) return;
        
        this.charts.live = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Reward',
                    data: [],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Success Rate',
                    data: [],
                    borderColor: '#FFC185',
                    backgroundColor: 'rgba(255, 193, 133, 0.1)',
                    tension: 0.4,
                    fill: false,
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: { display: true, text: 'Reward' }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: { display: true, text: 'Success Rate (%)' },
                        grid: { drawOnChartArea: false }
                    }
                },
                plugins: {
                    legend: { position: 'top' }
                }
            }
        });
        
        appState.charts.live = this.charts.live;
    }

    createEfficiencyChart() {
        const ctx = document.getElementById('efficiencyChart');
        if (!ctx) return;
        
        this.charts.efficiency = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [0, 200, 400, 600, 800, 1000],
                datasets: [{
                    label: 'LLM-Guided RL',
                    data: [1.0, 2.1, 3.2, 3.8, 4.2, 4.7],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Traditional RL',
                    data: [1.0, 1.5, 2.0, 2.3, 2.8, 3.2],
                    borderColor: '#B4413C',
                    backgroundColor: 'rgba(180, 65, 60, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: { display: true, text: 'Sample Efficiency (x)' }
                    },
                    x: {
                        title: { display: true, text: 'Training Episodes' }
                    }
                },
                plugins: {
                    legend: { position: 'top' }
                }
            }
        });
        
        appState.charts.efficiency = this.charts.efficiency;
    }

    createTaskChart() {
        const ctx = document.getElementById('taskChart');
        if (!ctx) return;
        
        this.charts.task = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Object Manipulation', 'Precision Assembly', 'Collaborative Tasks', 'Navigation', 'Inspection'],
                datasets: [{
                    label: 'Success Rate (%)',
                    data: [94, 82, 88, 76, 91],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.2)',
                    pointBackgroundColor: '#1FB8CD',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#1FB8CD'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20
                        }
                    }
                },
                plugins: {
                    legend: { position: 'top' }
                }
            }
        });
        
        appState.charts.task = this.charts.task;
    }

    updateChart(chartName, data) {
        const chart = this.charts[chartName];
        if (chart) {
            Object.assign(chart.data, data);
            chart.update();
        }
    }

    destroyAllCharts() {
        Object.values(this.charts).forEach(chart => {
            if (chart && chart.destroy) {
                chart.destroy();
            }
        });
        this.charts = {};
        appState.charts = {};
    }
}

// Global Instances
let nlpProcessor;
let robotSimulation;
let trainingManager;
let collaborationManager;
let aiAssistant;
let rewardDesigner;
let chartManager;

// Application Initialization
document.addEventListener('DOMContentLoaded', function() {
    initializeApplication();
});

function initializeApplication() {
    console.log('Initializing Ultimate Advanced Robotics Training Platform...');
    
    // Initialize core components
    nlpProcessor = new NLPProcessor();
    trainingManager = new TrainingManager();
    collaborationManager = new CollaborationManager();
    aiAssistant = new AIAssistant();
    chartManager = new ChartManager();
    
    // Initialize robot simulation if canvas exists
    const simulationCanvas = document.getElementById('robotSimulation');
    if (simulationCanvas) {
        robotSimulation = new RobotSimulation(simulationCanvas);
    }
    
    // Initialize reward designer if elements exist
    if (document.getElementById('rewardCanvas')) {
        rewardDesigner = new RewardDesigner();
    }
    
    // Setup event handlers
    setupEventHandlers();
    
    // Initialize charts
    chartManager.initializeCharts();
    
    // Setup language selector
    setupLanguageSelector();
    
    // Initialize training algorithm
    const defaultAlgorithm = TRAINING_ALGORITHMS[appState.selectedAlgorithm];
    trainingManager.initialize(appState.selectedAlgorithm, defaultAlgorithm.defaultParams);
    
    console.log('Platform initialized successfully!');
}

function setupEventHandlers() {
    // Navigation
    setupNavigation();
    
    // Onboarding
    setupOnboarding();
    
    // Dashboard interactions
    setupDashboard();
    
    // Studio interactions
    setupStudio();
    
    // Analytics interactions
    setupAnalytics();
    
    // Collaboration interactions
    setupCollaboration();
    
    // Training controls
    setupTrainingControls();
}

function setupNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetView = btn.dataset.view;
            switchView(targetView);
            
            // Update nav button states
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function switchView(viewName) {
    // Hide all views
    document.querySelectorAll('.view-container').forEach(view => {
        view.classList.add('hidden');
    });
    
    // Show target view
    const targetView = document.getElementById(`${viewName}View`);
    if (targetView) {
        targetView.classList.remove('hidden');
        appState.currentView = viewName;
        
        // Initialize view-specific content
        if (viewName === 'studio') {
            initializeStudioView();
        } else if (viewName === 'analytics') {
            initializeAnalyticsView();
        } else if (viewName === 'collaboration') {
            initializeCollaborationView();
        }
    }
}

function setupOnboarding() {
    const startBtn = document.getElementById('startOnboarding');
    const skipBtn = document.getElementById('skipTutorial');
    const nextBtn = document.getElementById('nextStep');
    const prevBtn = document.getElementById('prevStep');
    const startPlatformBtn = document.getElementById('startPlatform');
    
    if (startBtn) {
        startBtn.addEventListener('click', showOnboarding);
    }
    
    if (skipBtn) {
        skipBtn.addEventListener('click', hideOnboarding);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextOnboardingStep);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', previousOnboardingStep);
    }
    
    if (startPlatformBtn) {
        startPlatformBtn.addEventListener('click', () => {
            hideOnboarding();
            switchView('studio');
        });
    }
}

function showOnboarding() {
    const modal = document.getElementById('onboardingModal');
    if (modal) {
        modal.classList.remove('hidden');
        appState.onboarding.currentStep = 0;
        updateOnboardingStep();
    }
}

function hideOnboarding() {
    const modal = document.getElementById('onboardingModal');
    if (modal) {
        modal.classList.add('hidden');
        appState.onboarding.completed = true;
    }
}

function nextOnboardingStep() {
    if (appState.onboarding.currentStep < appState.onboarding.totalSteps - 1) {
        appState.onboarding.currentStep++;
        updateOnboardingStep();
    }
}

function previousOnboardingStep() {
    if (appState.onboarding.currentStep > 0) {
        appState.onboarding.currentStep--;
        updateOnboardingStep();
    }
}

function updateOnboardingStep() {
    const currentStep = appState.onboarding.currentStep;
    const totalSteps = appState.onboarding.totalSteps;
    
    // Update step content
    document.querySelectorAll('.onboarding-step').forEach((step, index) => {
        if (index === currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
    
    // Update step indicators
    document.querySelectorAll('.step-dot').forEach((dot, index) => {
        if (index <= currentStep) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prevStep');
    const nextBtn = document.getElementById('nextStep');
    const startBtn = document.getElementById('startPlatform');
    
    if (prevBtn) {
        prevBtn.style.display = currentStep === 0 ? 'none' : 'block';
    }
    
    if (nextBtn && startBtn) {
        if (currentStep === totalSteps - 1) {
            nextBtn.classList.add('hidden');
            startBtn.classList.remove('hidden');
        } else {
            nextBtn.classList.remove('hidden');
            startBtn.classList.add('hidden');
        }
    }
}

function setupDashboard() {
    // Robot platform selection
    document.querySelectorAll('.platform-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.platform-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            appState.selectedRobot = card.dataset.robot;
            
            if (robotSimulation) {
                robotSimulation.initializeRobot();
            }
        });
    });
    
    // Template selection
    document.querySelectorAll('.template-card').forEach(card => {
        card.addEventListener('click', () => {
            appState.selectedTemplate = card.dataset.template;
            switchView('studio');
            
            // Load template configuration
            const template = TRAINING_TEMPLATES[appState.selectedTemplate];
            if (template) {
                loadTemplateConfiguration(template);
            }
        });
    });
    
    // Create project button
    const createProjectBtn = document.getElementById('createProject');
    if (createProjectBtn) {
        createProjectBtn.addEventListener('click', () => {
            switchView('studio');
        });
    }
}

function loadTemplateConfiguration(template) {
    // Set algorithm
    appState.selectedAlgorithm = template.defaultAlgorithm;
    
    // Update algorithm UI
    document.querySelectorAll('.algorithm-card').forEach(card => {
        card.classList.remove('active');
    });
    
    const algorithmCard = document.querySelector(`[data-algorithm="${template.defaultAlgorithm}"]`);
    if (algorithmCard) {
        algorithmCard.classList.add('active');
    }
    
    // Load reward components
    if (rewardDesigner) {
        rewardDesigner.components = [];
        template.rewardComponents.forEach(component => {
            rewardDesigner.addComponent(component);
        });
    }
    
    // Set hyperparameters
    const algorithm = TRAINING_ALGORITHMS[template.defaultAlgorithm];
    if (algorithm) {
        trainingManager.initialize(template.defaultAlgorithm, algorithm.defaultParams);
        updateHyperparameterUI(algorithm.defaultParams);
    }
}

function updateHyperparameterUI(params) {
    Object.entries(params).forEach(([key, value]) => {
        const input = document.getElementById(key);
        if (input) {
            input.value = value;
            
            // Update display value
            const valueDisplay = input.parentElement.querySelector('.param-value');
            if (valueDisplay) {
                if (key.includes('Rate')) {
                    valueDisplay.textContent = value.toFixed(4);
                } else if (key.includes('exploration')) {
                    valueDisplay.textContent = `${(value * 100).toFixed(0)}%`;
                } else {
                    valueDisplay.textContent = value.toString();
                }
            }
        }
    });
}

function setupStudio() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            switchStudioTab(targetTab);
        });
    });
    
    // NLP command processing
    const processBtn = document.getElementById('processCommand');
    if (processBtn) {
        processBtn.addEventListener('click', processNLPCommand);
    }
    
    // Voice input simulation
    const voiceBtn = document.getElementById('voiceInput');
    if (voiceBtn) {
        voiceBtn.addEventListener('click', simulateVoiceInput);
    }
    
    // Algorithm selection
    document.querySelectorAll('.algorithm-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.algorithm-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            appState.selectedAlgorithm = card.dataset.algorithm;
            
            // Load algorithm defaults
            const algorithm = TRAINING_ALGORITHMS[appState.selectedAlgorithm];
            if (algorithm) {
                trainingManager.initialize(appState.selectedAlgorithm, algorithm.defaultParams);
                updateHyperparameterUI(algorithm.defaultParams);
            }
        });
    });
    
    // Hyperparameter controls
    setupHyperparameterControls();
    
    // Simulation controls
    setupSimulationControls();
    
    // Training actions
    const startTrainingBtn = document.getElementById('startTraining');
    if (startTrainingBtn) {
        startTrainingBtn.addEventListener('click', () => {
            trainingManager.startTraining();
        });
    }
}

function switchStudioTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // Show tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tabName}Tab`).classList.add('active');
}

async function processNLPCommand() {
    const commandInput = document.getElementById('nlpCommand');
    const command = commandInput.value.trim();
    
    if (!command) return;
    
    // Show processing state
    const processBtn = document.getElementById('processCommand');
    const originalText = processBtn.textContent;
    processBtn.textContent = 'Processing...';
    processBtn.disabled = true;
    
    try {
        // Process command with NLP
        const analysis = await nlpProcessor.processCommand(command, appState.language);
        
        // Update intent classification UI
        updateIntentClassificationUI(analysis);
        
        // Update task decomposition UI
        updateTaskDecompositionUI(analysis);
        
        // Get AI assistant analysis
        const aiAnalysis = await aiAssistant.analyzeSituation(
            command, 
            appState.simulation, 
            appState.training
        );
        
        // Update AI assistant UI
        updateAIAssistantUI(aiAnalysis);
        
        // Execute command in simulation
        if (robotSimulation) {
            robotSimulation.executeCommand(command);
        }
        
    } catch (error) {
        console.error('Command processing failed:', error);
    } finally {
        processBtn.textContent = originalText;
        processBtn.disabled = false;
    }
}

function updateIntentClassificationUI(analysis) {
    const intentResult = document.querySelector('.intent-result');
    if (!intentResult) return;
    
    const confidence = (analysis.confidence * 100).toFixed(0);
    
    intentResult.innerHTML = `
        <div class="intent-item">
            <span class="intent-label">${analysis.intent.type}</span>
            <div class="confidence-bar">
                <div class="confidence-fill" style="width: ${confidence}%"></div>
            </div>
            <span class="confidence-score">${confidence}%</span>
        </div>
    `;
}

function updateTaskDecompositionUI(analysis) {
    const taskSteps = document.querySelector('.task-steps');
    if (!taskSteps) return;
    
    taskSteps.innerHTML = analysis.taskSteps.map((step, index) => `
        <div class="task-step">${index + 1}. ${step}</div>
    `).join('');
}

function updateAIAssistantUI(analysis) {
    const assistantMessage = document.querySelector('.assistant-message');
    if (assistantMessage && analysis.suggestions.length > 0) {
        const suggestion = analysis.suggestions[0];
        assistantMessage.textContent = `I've analyzed your command and suggest: ${suggestion.description}`;
    }
    
    // Update suggestions
    const suggestionsContainer = document.querySelector('.assistant-suggestions');
    if (suggestionsContainer && analysis.suggestions.length > 0) {
        const suggestionsHTML = analysis.suggestions.slice(0, 2).map(suggestion => `
            <div class="suggestion-item" onclick="aiAssistant.applySuggestion(${JSON.stringify(suggestion).replace(/"/g, '&quot;')})">
                <span>${suggestion.icon}</span>
                <span>${suggestion.title}</span>
            </div>
        `).join('');
        
        suggestionsContainer.innerHTML = `
            <h4>Smart Suggestions</h4>
            ${suggestionsHTML}
        `;
    }
}

function simulateVoiceInput() {
    const commands = [
        "Pick up the red cube and place it on the blue block",
        "Stack all the blocks in a pyramid shape", 
        "Sort the objects by color from left to right",
        "Carefully insert the cylinder into the matching hole",
        "Move the green sphere to the corner of the workspace"
    ];
    
    const randomCommand = commands[Math.floor(Math.random() * commands.length)];
    const commandInput = document.getElementById('nlpCommand');
    
    // Simulate typing effect
    commandInput.value = '';
    let i = 0;
    const typeInterval = setInterval(() => {
        commandInput.value += randomCommand[i];
        i++;
        
        if (i >= randomCommand.length) {
            clearInterval(typeInterval);
            // Auto-process the command
            setTimeout(() => processNLPCommand(), 500);
        }
    }, 50);
}

function setupHyperparameterControls() {
    // Learning rate
    const lrSlider = document.getElementById('learningRate');
    if (lrSlider) {
        lrSlider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            trainingManager.adjustHyperparameter('learningRate', value);
            updateParamValue(e.target, value.toFixed(4));
        });
    }
    
    // Exploration rate
    const explorationSlider = document.getElementById('exploration');
    if (explorationSlider) {
        explorationSlider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            trainingManager.adjustHyperparameter('explorationRate', value);
            updateParamValue(e.target, `${(value * 100).toFixed(0)}%`);
        });
    }
    
    // Gamma (discount factor)
    const gammaSlider = document.getElementById('gamma');
    if (gammaSlider) {
        gammaSlider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            trainingManager.adjustHyperparameter('gamma', value);
            updateParamValue(e.target, value.toFixed(3));
        });
    }
    
    // Live controls in monitoring tab
    const liveLR = document.getElementById('liveLR');
    if (liveLR) {
        liveLR.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            trainingManager.adjustHyperparameter('learningRate', value);
            updateLiveValue(e.target, value.toFixed(4));
        });
    }
    
    const liveExploration = document.getElementById('liveExploration');
    if (liveExploration) {
        liveExploration.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            trainingManager.adjustHyperparameter('explorationRate', value);
            updateLiveValue(e.target, `${(value * 100).toFixed(0)}%`);
        });
    }
}

function updateParamValue(slider, displayValue) {
    const valueSpan = slider.parentElement.querySelector('.param-value');
    if (valueSpan) {
        valueSpan.textContent = displayValue;
    }
}

function updateLiveValue(slider, displayValue) {
    const valueSpan = slider.parentElement.querySelector('.live-value');
    if (valueSpan) {
        valueSpan.textContent = displayValue;
    }
}

function setupSimulationControls() {
    // Camera view selector
    const cameraSelect = document.getElementById('cameraView');
    if (cameraSelect) {
        cameraSelect.addEventListener('change', (e) => {
            // In a real implementation, this would change the camera perspective
            console.log('Camera view changed to:', e.target.value);
        });
    }
    
    // Environment selector
    const envSelect = document.getElementById('environment');
    if (envSelect) {
        envSelect.addEventListener('change', (e) => {
            appState.selectedEnvironment = e.target.value;
            if (robotSimulation) {
                robotSimulation.initializeEnvironment();
            }
        });
    }
    
    // Simulation control buttons
    const resetBtn = document.getElementById('resetSim');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (robotSimulation) {
                robotSimulation.reset();
            }
        });
    }
    
    const runBtn = document.getElementById('runSim');
    if (runBtn) {
        runBtn.addEventListener('click', () => {
            appState.simulation.running = !appState.simulation.running;
            runBtn.textContent = appState.simulation.running ? 'Pause Simulation' : 'Run Simulation';
        });
    }
}

function setupTrainingControls() {
    // Monitoring tab controls
    const pauseBtn = document.getElementById('pauseTraining');
    if (pauseBtn) {
        pauseBtn.addEventListener('click', () => trainingManager.pauseTraining());
    }
    
    const resumeBtn = document.getElementById('resumeTraining');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => trainingManager.startTraining());
    }
    
    const stopBtn = document.getElementById('stopTraining');
    if (stopBtn) {
        stopBtn.addEventListener('click', () => trainingManager.stopTraining());
    }
    
    const saveBtn = document.getElementById('saveCheckpoint');
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            // Simulate saving checkpoint
            console.log('Checkpoint saved at episode:', appState.training.episode);
        });
    }
}

function setupAnalytics() {
    // Chart controls
    document.querySelectorAll('[data-metric]').forEach(btn => {
        btn.addEventListener('click', () => {
            const metric = btn.dataset.metric;
            updateAnalyticsView(metric);
            
            // Update button states
            btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Export data button
    const exportBtn = document.getElementById('exportData');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportAnalyticsData);
    }
    
    // Generate report button
    const reportBtn = document.getElementById('generateReport');
    if (reportBtn) {
        reportBtn.addEventListener('click', generateAnalyticsReport);
    }
}

function updateAnalyticsView(metric) {
    // Update charts based on selected metric
    if (appState.charts.efficiency) {
        switch (metric) {
            case 'efficiency':
                chartManager.updateChart('efficiency', {
                    datasets: [{
                        label: 'Sample Efficiency',
                        data: [1.0, 2.1, 3.2, 3.8, 4.2, 4.7],
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)'
                    }]
                });
                break;
            case 'convergence':
                chartManager.updateChart('efficiency', {
                    datasets: [{
                        label: 'Convergence Speed',
                        data: [0.1, 0.8, 1.5, 2.2, 2.8, 3.1],
                        borderColor: '#FFC185',
                        backgroundColor: 'rgba(255, 193, 133, 0.1)'
                    }]
                });
                break;
        }
    }
}

function exportAnalyticsData() {
    // Simulate data export
    const data = {
        trainingMetrics: appState.training,
        performanceHistory: trainingManager.history,
        robotConfiguration: ROBOT_PLATFORMS[appState.selectedRobot],
        exportTimestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `robotics_training_data_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    URL.revokeObjectURL(url);
}

function generateAnalyticsReport() {
    // Simulate report generation
    const report = {
        summary: {
            totalEpisodes: appState.training.episode,
            finalSuccessRate: appState.training.successRate,
            averageReward: appState.training.avgReward,
            trainingTime: Date.now() - (appState.training.startTime || Date.now())
        },
        insights: [
            'Training converged faster than expected with LLM guidance',
            'Sample efficiency improved by 4.7x compared to baseline',
            'Success rate reached 89.5% after 1000 episodes'
        ],
        recommendations: [
            'Consider increasing task difficulty for further improvement',
            'Explore transfer learning to related tasks',
            'Deploy to physical robot for real-world validation'
        ]
    };
    
    console.log('Generated Report:', report);
    
    // In a real implementation, this would generate a PDF or detailed HTML report
    alert('Report generated successfully! Check console for details.');
}

function setupCollaboration() {
    // Team actions
    const inviteBtn = document.getElementById('inviteTeam');
    if (inviteBtn) {
        inviteBtn.addEventListener('click', simulateTeamInvite);
    }
    
    const startSessionBtn = document.getElementById('startSession');
    if (startSessionBtn) {
        startSessionBtn.addEventListener('click', () => {
            collaborationManager.startSession('project_123');
            updateCollaborationUI();
        });
    }
    
    // Project interactions
    setupProjectInteractions();
    
    // Knowledge marketplace
    setupMarketplace();
}

function simulateTeamInvite() {
    // Simulate sending team invitations
    const emails = ['sarah.chen@company.com', 'alex.rodriguez@company.com'];
    console.log('Invitations sent to:', emails);
    
    // Add simulated team members
    setTimeout(() => {
        const newMember = {
            name: 'Emma Wilson',
            role: 'Engineer',
            status: 'online',
            avatar: '👩‍💻'
        };
        
        appState.collaboration.participants.push(newMember);
        updateCollaborationUI();
    }, 2000);
}

function setupProjectInteractions() {
    // Join session buttons
    document.querySelectorAll('.project-card .btn--primary').forEach(btn => {
        if (btn.textContent.includes('Join')) {
            btn.addEventListener('click', (e) => {
                const projectCard = e.target.closest('.project-card');
                const projectName = projectCard.querySelector('h4').textContent;
                
                collaborationManager.joinSession('session_' + Math.random().toString(36).substr(2, 9));
                console.log('Joined project:', projectName);
                updateCollaborationUI();
            });
        }
    });
}

function setupMarketplace() {
    // Category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            const category = e.target.value;
            filterKnowledgeItems(category);
        });
    }
    
    // Knowledge item interactions
    document.querySelectorAll('.knowledge-card .btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const action = btn.textContent.toLowerCase();
            const knowledgeCard = e.target.closest('.knowledge-card');
            const itemName = knowledgeCard.querySelector('h4').textContent;
            
            if (action.includes('purchase') || action.includes('download')) {
                console.log('Acquiring knowledge item:', itemName);
                // Simulate acquisition
                btn.textContent = 'Downloaded';
                btn.disabled = true;
                btn.classList.remove('btn--primary');
                btn.classList.add('btn--outline');
            }
        });
    });
}

function filterKnowledgeItems(category) {
    // In a real implementation, this would filter the marketplace items
    console.log('Filtering marketplace by category:', category);
}

function updateCollaborationUI() {
    // Update team member presence indicators
    const presenceIndicator = document.querySelector('.presence-indicator');
    if (presenceIndicator) {
        const onlineCount = appState.collaboration.participants.filter(p => p.status === 'online').length;
        presenceIndicator.innerHTML = `
            <span class="presence-dot online"></span>
            <span>${onlineCount} online</span>
        `;
    }
    
    // Update active session indicator
    if (appState.collaboration.activeSession) {
        // Show collaboration indicators in UI
        console.log('Active collaboration session:', appState.collaboration.sessionId);
    }
}

function setupLanguageSelector() {
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.addEventListener('change', (e) => {
            appState.language = e.target.value;
            updateUILanguage(appState.language);
        });
    }
}

function updateUILanguage(language) {
    const texts = LANGUAGES[language] || LANGUAGES.en;
    
    // Update key UI elements
    document.querySelectorAll('[data-text]').forEach(element => {
        const textKey = element.dataset.text;
        if (texts[textKey]) {
            element.textContent = texts[textKey];
        }
    });
    
    console.log('Language updated to:', language);
}

function initializeStudioView() {
    // Initialize robot simulation if not already done
    if (!robotSimulation) {
        const canvas = document.getElementById('robotSimulation');
        if (canvas) {
            robotSimulation = new RobotSimulation(canvas);
        }
    }
    
    // Initialize reward designer if not already done
    if (!rewardDesigner) {
        const canvas = document.getElementById('rewardCanvas');
        if (canvas) {
            rewardDesigner = new RewardDesigner();
        }
    }
}

function initializeAnalyticsView() {
    // Refresh analytics data
    if (chartManager) {
        chartManager.destroyAllCharts();
        chartManager.initializeCharts();
    }
}

function initializeCollaborationView() {
    // Update collaboration status
    updateCollaborationUI();
}

// Export global functions for HTML onclick handlers
window.rewardDesigner = rewardDesigner;
window.aiAssistant = aiAssistant;

// Performance monitoring
setInterval(() => {
    if (appState.training.active && trainingManager) {
        // Update real-time metrics
        const now = Date.now();
        const trainingDuration = now - (appState.training.startTime || now);
        
        // Update training speed calculation
        const episodesPerSecond = appState.training.episode / (trainingDuration / 1000);
        const episodesPerMinute = Math.round(episodesPerSecond * 60);
        
        const speedElement = document.getElementById('trainingSpeed');
        if (speedElement) {
            speedElement.textContent = episodesPerMinute.toString();
        }
    }
}, 1000);

console.log('Ultimate Advanced Robotics Training Platform loaded successfully!');