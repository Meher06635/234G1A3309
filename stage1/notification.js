
const rawNotifications = [
  {
    "ID": "d146095a-0d86-4a34-9e69-3900a14576bc",
    "Type": "Result",
    "Message": "mid-sem",
    "Timestamp": "2026-04-22 17:51:30"
  },
  {
    "ID": "b283218f-ea5a-4b7c-93a9-1f2f240d64b0",
    "Type": "Placement",
    "Message": "CSX Corporation hiring",
    "Timestamp": "2026-04-22 17:51:18"
  },
  {
    "ID": "81589ada-0ad3-4f77-9554-f52fb558e09d",
    "Type": "Event",
    "Message": "farewell",
    "Timestamp": "2026-04-22 17:51:06"
  },
  {
    "ID": "0005513a-142b-4bbc-8678-eefec65e1ede",
    "Type": "Result",
    "Message": "mid-sem",
    "Timestamp": "2026-04-22 17:50:54"
  },
  {
    "ID": "ea836726-c25e-4f21-a72f-544a6af8a37f",
    "Type": "Result",
    "Message": "project-review",
    "Timestamp": "2026-04-22 17:50:42"
  },
  {
    "ID": "003cb427-8fc6-47f7-bb00-be228f6b0d2c",
    "Type": "Result",
    "Message": "external",
    "Timestamp": "2026-04-22 17:50:30"
  },
  {
    "ID": "e5c4ff20-31bf-4d40-8f02-72fda59e8918",
    "Type": "Result",
    "Message": "project-review",
    "Timestamp": "2026-04-22 17:50:18"
  },
  {
    "ID": "1cfce5ee-ad37-4894-8946-d707627176a5",
    "Type": "Event",
    "Message": "tech-fest",
    "Timestamp": "2026-04-22 17:50:06"
  },
  {
    "ID": "cf2885a6-45ac-4ba0-b548-6e9e9d4c52c8",
    "Type": "Result",
    "Message": "project-review",
    "Timestamp": "2026-04-22 17:49:54"
  },
  {
    "ID": "8a7412bd-6065-4d09-8501-a37f11cc848b",
    "Type": "Placement",
    "Message": "Advanced Micro Devices Inc. hiring",
    "Timestamp": "2026-04-22 17:49:42"
  }
];


const TYPE_WEIGHTS = {
  'Placement': 30,
  'Result': 20,
  'Event': 10
};

const MESSAGE_WEIGHTS = {
  'mid-sem': 5,
  'project-review': 4,
  'external': 3,
  'tech-fest': 2,
  'farewell': 1
};

const processPriorityInbox = () => {
  console.log("Processing mock stream datasets safely...");


  const scoredNotifications = rawNotifications.map(notif => {
    const typeScore = TYPE_WEIGHTS[notif.Type] || 0;
    
    let messageScore = 0;
    for (const [key, weight] of Object.entries(MESSAGE_WEIGHTS)) {
      if (notif.Message.toLowerCase().includes(key)) {
        messageScore = weight;
        break;
      }
    }
    
    const totalWeight = typeScore + messageScore;
    const timestampUnix = new Date(notif.Timestamp.replace(' ', 'T')).getTime();

    return {
      ID: notif.ID,
      Type: notif.Type,
      Message: notif.Message,
      Timestamp: notif.Timestamp,
      totalWeight,
      timestampUnix
    };
  });

  
  scoredNotifications.sort((a, b) => {
    if (b.totalWeight !== a.totalWeight) {
      return b.totalWeight - a.totalWeight;
    }
    return b.timestampUnix - a.timestampUnix; 
  });


  const top10Notifications = scoredNotifications.slice(0, 10);

  console.log("\n=================== STAGE 1: TOP 10 PRIORITY INBOX ===================");
  console.log(JSON.stringify(top10Notifications, null, 2));
  console.log("=======================================================================");
};

processPriorityInbox();