// All project text lives here. Add a project to `projects` and its card and window appear by themselves.
// `dialog` opens a hand-written window from index.html instead of the shared template.
export const projects = [
  {
    name: 'Istanbul Bus Scheduling',
    category: 'Optimization / IEEE CAMAD',
    teaser: 'When should the next bus leave?',
    dialog: 'route',
  },
  {
    name: 'CommerceFlow',
    category: 'E-commerce / In development',
    teaser: 'An event-driven shop where creating a product automatically opens a stock record.',
    folder: 'commerceFlow/',
    status: 'In development',
    description: 'An event-driven shop where creating a product automatically opens a stock record. The product and inventory services each own a PostgreSQL database.',
    features: [
      'I tested the product-to-stock flow end to end.',
      'Saving the event alongside the product keeps a database write and a message from drifting apart.',
      'Each service owns its data. Avro defines the messages they exchange.',
    ],
    stack: ['Kotlin', 'Spring Boot', 'PostgreSQL', 'Debezium', 'Kafka', 'Avro', 'Docker'],
    links: [{label: 'View on GitHub', url: 'https://github.com/bestekucuk/CommerceFlow'}],
    steps: [
      {
        title: 'Product service',
        detail: 'Creates a product',
        tip: 'The service records the new product and prepares a ProductCreated event.',
      },
      {
        title: 'Outbox table',
        detail: 'PostgreSQL',
        tip: 'Both writes commit in one transaction. If it fails, neither record survives.',
      },
      {
        title: 'Debezium',
        detail: 'Reads committed changes',
        tip: 'Change data capture picks up the saved event without a second request from the product service.',
      },
      {
        title: 'Kafka',
        detail: 'ProductCreated',
        tip: 'The inventory service can process the event independently of the original request.',
      },
      {
        title: 'Inventory service',
        detail: 'Opens the stock record',
        tip: 'The new product now has its own inventory entry in a separate database.',
      },
    ],
  },
  {
    name: 'Hospital Automation System',
    category: 'Healthcare / Java',
    teaser: 'Patients choose a hospital, clinic, doctor and date to book an appointment.',
    folder: 'hospital/',
    status: 'Desktop app',
    description: 'Patients choose a hospital, clinic, doctor and date to book an appointment. The desktop app saves each booking and displays appointments in a table.',
    features: [
      'I built a booking flow that starts with a hospital and ends with a saved appointment.',
      'The interface separates selecting a doctor from choosing a visit date.',
      'A table lets patients check the details after booking.',
    ],
    stack: ['Java', 'Swing', 'JDBC', 'SQL'],
    links: [{label: 'View on GitHub', url: 'https://github.com/bestekucuk/Hospital-Automation-System'}],
    steps: [
      {
        title: 'Hospital & clinic',
        detail: 'Choose a department',
        tip: 'A patient starts by choosing where to receive care.',
      },
      {
        title: 'Doctor & date',
        detail: 'Plan the visit',
        tip: 'The selected doctor and date become part of the appointment.',
      },
      {
        title: 'JDBC',
        detail: 'Save the booking',
        tip: 'The Java client writes the appointment to a SQL database.',
      },
      {
        title: 'Appointments',
        detail: 'Review the visit',
        tip: 'The table presents the recorded appointment in a single row.',
      },
    ],
  },
  {
    name: 'Green Office',
    category: 'IoT / Flutter',
    teaser: 'What happens when the last person leaves the office?',
    folder: 'greenOffice/',
    status: 'IoT prototype',
    description: 'What happens when the last person leaves the office? I connected occupancy signals with electricity readings to flag devices left running. Weekly charts and a points system made saving energy a shared activity.',
    features: [
      'I connected office occupancy with electricity readings.',
      'The last person leaving can get a reminder to check the lights and air conditioning.',
      'Weekly charts and a shared leaderboard help the team follow its progress.',
    ],
    stack: ['ASP.NET Core', 'MongoDB', 'Flutter', 'Firebase'],
    links: [],
    steps: [
      {
        title: 'Office sensors',
        detail: 'Presence and energy use',
        tip: 'A power reading alone cannot tell us whether the office is empty.',
      },
      {
        title: 'Backend',
        detail: 'Check occupancy',
        tip: 'The service checks whether anyone remains when a person leaves.',
      },
      {
        title: 'Notification',
        detail: 'Prompt the last person',
        tip: 'A reminder gives the person a chance to switch off unused devices.',
      },
      {
        title: 'Leaderboard',
        detail: 'Track participation',
        tip: 'Confirmed actions earn points that feed the team ranking.',
      },
    ],
  },
  {
    name: 'From text to topic',
    category: 'Machine learning / NLP',
    teaser: 'I trained a neural network to sort text into 26 topics.',
    folder: 'textClassifier/',
    status: 'Mobile prototype',
    description: 'I trained a neural network to sort text into 26 topics. A Flutter client extracts words from a photo and sends them to a Flask API for classification.',
    features: [
      'I trained a feedforward neural network to classify articles into 26 topics.',
      'I served the model through Flask so the mobile app could send extracted text for prediction.',
      'This keeps image recognition and topic prediction separate.',
    ],
    stack: ['Python', 'Keras', 'Flask', 'Flutter', 'ML Kit'],
    links: [
      {
        label: 'View on GitHub',
        url: 'https://github.com/bestekucuk/Text-Classification-with-Feedforward-Neural-Networks',
      },
      {
        label: 'Flutter app',
        url: 'https://github.com/bestekucuk/Text-Detection-Classification--MobileApp-WithFlutter',
      },
    ],
    steps: [
      {
        title: 'Flutter',
        detail: 'Select a photo',
        tip: 'The app starts with an image containing printed text.',
      },
      {
        title: 'ML Kit',
        detail: 'Read the words',
        tip: 'Optical character recognition turns the image into a string.',
      },
      {
        title: 'Flask API',
        detail: 'Receive the text',
        tip: 'The app submits the extracted words to the prediction endpoint.',
      },
      {
        title: 'Neural network',
        detail: 'Predict a topic',
        tip: 'The model converts words to numerical features and scores the topic categories.',
      },
      {
        title: 'Mobile result',
        detail: 'Display the prediction',
        tip: 'The app presents the predicted category alongside the scanned text.',
      },
    ],
  },
  {
    name: 'TCP Messenger',
    category: 'Networking / C#',
    teaser: 'A desktop client sends a message to a server.',
    folder: 'tcpMessenger/',
    status: 'Desktop demo',
    description: 'A desktop client sends a message to a server. Both windows handle incoming messages as they arrive.',
    features: [
      'I built separate client and server windows to make both ends of a TCP connection visible.',
      'Each window responds to incoming data as it arrives.',
      'Running both windows makes it easy to follow a message from sender to receiver.',
    ],
    stack: ['C#', 'Windows Forms', 'SimpleTCP'],
    links: [{label: 'View on GitHub', url: 'https://github.com/bestekucuk/socket-programming'}],
    steps: [
      {
        title: 'Server',
        detail: 'Listen on a port',
        tip: 'The server waits for a connection before messages can travel.',
      },
      {
        title: 'Client',
        detail: 'Connect to the server',
        tip: 'The client uses the listening address and port.',
      },
      {
        title: 'TCP stream',
        detail: 'Send the message',
        tip: 'The connection carries an ordered stream of bytes between the two programs.',
      },
      {
        title: 'Receiver',
        detail: 'Display incoming text',
        tip: 'The receiving window handles incoming data and updates its display.',
      },
    ],
  },
  {
    name: 'Knapsack Solver',
    category: 'Algorithms / Python',
    teaser: 'Which items offer the most value within a weight limit?',
    folder: 'knapsack/',
    status: 'Algorithm study',
    description: 'Which items offer the most value within a weight limit? I implemented a greedy ranking by value per unit of weight and a dynamic programming solution for the same problem.',
    features: [
      'I compared two ways to choose whole items under a weight limit.',
      'A greedy choice is quick, but a high value-to-weight ratio can leave unusable space.',
      'Dynamic programming compares the value of taking or skipping each item.',
    ],
    stack: ['Python', 'Greedy search', 'Dynamic programming'],
    links: [{label: 'View on GitHub', url: 'https://github.com/bestekucuk/knapsnack'}],
    steps: [
      {
        title: 'Example input',
        detail: 'Capacity 10',
        tip: 'Three items weigh 6, 5 and 5 units and are worth 13, 10 and 10.',
      },
      {
        title: 'Greedy choice',
        detail: 'Value 13',
        tip: 'The first item has the highest ratio. With 4 units left, neither remaining item fits.',
      },
      {
        title: 'Dynamic programming',
        detail: 'Value 20',
        tip: 'Skipping the first item leaves room for both 5-unit items.',
      },
      {
        title: 'Comparison',
        detail: '7 more value units',
        tip: 'In this illustrative example, choosing the best pair beats the best individual ratio.',
      },
    ],
  },
  {
    name: 'Eating Habits and Sleep Quality',
    category: 'Data Science / Python',
    teaser: 'Can eating habits help predict how well someone sleeps?',
    folder: 'sleepStudy/',
    status: 'Survey study',
    description: 'Can eating habits help predict how well someone sleeps? I tested several classifiers on self-reported survey data.',
    features: [
      'I encoded categorical responses and normalized the features before training.',
      'I compared predictions with reported sleep quality using confusion matrices.',
      'The survey can suggest associations, but it cannot establish cause and effect.',
    ],
    stack: ['scikit-learn', 'KNN', 'SVM', 'Logistic regression'],
    links: [{label: 'View on GitHub', url: 'https://github.com/bestekucuk/DataAnalyzing-and-Forecasting'}],
    steps: [
      {
        title: 'Survey',
        detail: 'Meals, caffeine and sleep',
        tip: 'Participants reported eating habits and rated their sleep quality.',
      },
      {
        title: 'Preparation',
        detail: 'Encode and normalize',
        tip: 'Numerical features make the survey responses usable by the models.',
      },
      {
        title: 'Classification',
        detail: 'Compare models',
        tip: 'The classifiers estimate a reported sleep category from the survey features.',
      },
      {
        title: 'Evaluation',
        detail: 'Inspect errors',
        tip: 'A confusion matrix shows which ratings the models most often mix up.',
      },
    ],
  },
]

// Rows of the AI Lab table, newest first.
export const lab = [
  {
    name: 'CommerceFlow',
    url: 'https://github.com/bestekucuk/CommerceFlow',
    description: 'I use Claude to write, test and review code across an e-commerce platform with eight backend services.',
    stack: ['Kotlin', 'Spring Boot', 'PostgreSQL', 'Kafka'],
    date: 'Nov 2026',
    status: 'building',
  },
  {
    name: 'Text classification',
    url: 'https://github.com/bestekucuk/Text-Classification-with-Feedforward-Neural-Networks',
    description: 'Classifies articles into 26 topics with a feedforward neural network served through a Flask API.',
    stack: ['Python', 'TensorFlow', 'FFNN', 'Flask'],
    date: 'Feb 2024',
    status: 'model',
  },
  {
    name: 'Text detection on mobile',
    url: 'https://github.com/bestekucuk/Text-Detection-Classification--MobileApp-WithFlutter',
    description: 'Extracts text from images with Google ML Kit, then predicts its topic with a custom NLP model.',
    stack: ['Flutter', 'Dart', 'ML Kit', 'OCR'],
    date: 'Feb 2024',
    status: 'prototype',
  },
  {
    name: 'Eating habits & sleep quality',
    url: 'https://github.com/bestekucuk/DataAnalyzing-and-Forecasting',
    description: 'Compares three classifiers on survey data to explore how eating habits relate to sleep quality.',
    stack: ['PCA', 'KNN', 'SVM', 'Logistic Regression'],
    date: 'Feb 2024',
    status: 'study',
  },
  {
    name: 'Genetic Algorithm Based Sustainable Traffic Management in Smart Cities: A Case Study for Istanbul',
    url: 'https://doi.org/10.1109/CAMAD62243.2024.10943064',
    description: 'Searches for bus schedules that reduce waiting while respecting capacity limits.',
    stack: ['Python', 'K-Means Clustering', 'N-BEATS', 'Genetic Algorithm'],
    date: '2024',
    status: 'published',
    linkLabel: 'Read the IEEE paper',
  },
]

// Offline copy of the reviewed cards in github.com/bestekucuk/portfolio-ai-agent/feed.json
export const offlineFeed = {
  'portfolio-ai-agent': {
    name: 'Portfolio AI Agent',
    description: 'I wanted to keep detailed READMEs without rewriting every change for my portfolio. This agent turns repository updates into short project cards I can review.',
    status: 'building',
    date: 'Dec 2026',
    sections: ['Projects', 'AI Lab'],
    stack: ['Python', 'GitHub Actions', 'Copilot CLI'],
    features: [
      'A daily scan compares public repositories with the previous inventory.',
      'Only eligible changes need a new draft during a regular scan.',
      'I choose which drafts appear on the site.',
    ],
    architecture: [
      'Discover — Compare public repository metadata with the last successful scan.',
      'Draft — Send the README and editorial rules to Copilot CLI.',
      'Validate — Check the card structure and calculate its score in Python.',
      'Publish — Add an approved card to the feed shared by Projects and AI Lab.',
    ],
    roadmap: [],
  },
}
