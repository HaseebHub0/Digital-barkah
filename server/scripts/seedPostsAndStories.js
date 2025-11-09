// scripts/seedPostsAndStories.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Post = require('../models/Post');
const Story = require('../models/Story');

// Load environment variables
dotenv.config();

// Sample data
const sampleUsers = [
  {
    name: 'Ahmad Al-Rashid',
    email: 'ahmad@example.com',
    password: 'password123',
    bio: 'Seeking knowledge and sharing wisdom. May Allah guide us all.',
    location: 'Riyadh, Saudi Arabia',
    favAyah: 'And whoever does righteous deeds - whether male or female - while being a believer, they will enter Paradise.',
    madhhab: 'Hanbali',
    interests: ['Quran', 'Hadith', 'Fiqh']
  },
  {
    name: 'Fatima Zahra',
    email: 'fatima@example.com',
    password: 'password123',
    bio: 'Student of knowledge. Sharing daily reminders and reflections.',
    location: 'Cairo, Egypt',
    favAyah: 'Indeed, with hardship comes ease.',
    madhhab: 'Shafi\'i',
    interests: ['Quran', 'Motivation', 'History']
  },
  {
    name: 'Omar Hassan',
    email: 'omar@example.com',
    password: 'password123',
    bio: 'Striving to be better each day. Barakallahu feekum.',
    location: 'Istanbul, Turkey',
    favAyah: 'And it is He who sends down rain from the sky, and We produce thereby vegetation of every kind.',
    madhhab: 'Hanafi',
    interests: ['Quran', 'Hadith', 'Arabic']
  },
  {
    name: 'Aisha Bint Ali',
    email: 'aisha@example.com',
    password: 'password123',
    bio: 'Love for Allah, love for the Prophet (SAW), love for the Ummah.',
    location: 'London, UK',
    favAyah: 'And We have certainly created man in the best of stature.',
    madhhab: 'Maliki',
    interests: ['Quran', 'Motivation', 'Fiqh']
  },
  {
    name: 'Yusuf Abdullah',
    email: 'yusuf@example.com',
    password: 'password123',
    bio: 'Remembering Allah in every moment. Alhamdulillah for everything.',
    location: 'Dubai, UAE',
    favAyah: 'And whoever fears Allah, He will make for him a way out.',
    madhhab: 'Hanafi',
    interests: ['Quran', 'Hadith', 'Motivation']
  }
];

const samplePosts = [
  {
    caption: 'Bismillah. Today\'s reminder: "The best of people are those who are most beneficial to others." Let us strive to be a source of goodness in this world. May Allah accept our efforts.',
    category: 'Reflection',
    userName: 'Ahmad Al-Rashid'
  },
  {
    caption: 'Quran 2:286 - "Allah does not burden a soul beyond that it can bear." Remember this when facing difficulties. Allah knows your strength better than you do. Trust in His wisdom.',
    category: 'Verse',
    userName: 'Fatima Zahra'
  },
  {
    caption: 'Dua for today: "O Allah, make the beginning of this day good, the middle prosperous, and the end successful." May Allah bless your day with goodness and success.',
    category: 'Dua',
    userName: 'Omar Hassan'
  },
  {
    caption: 'Motivation Monday: Every step you take towards Allah is a step away from despair. Keep moving forward, even if it\'s just one small step at a time. Progress, not perfection.',
    category: 'Motivation',
    userName: 'Aisha Bint Ali'
  },
  {
    caption: 'Reflection: Sometimes the best thing you can do is to be patient and trust Allah\'s timing. He knows what\'s best for you, even when you don\'t understand.',
    category: 'Reflection',
    userName: 'Yusuf Abdullah'
  },
  {
    caption: 'Quran 94:5-6 - "For indeed, with hardship comes ease. Indeed, with hardship comes ease." This verse is repeated twice to emphasize Allah\'s promise. Hold onto this during difficult times.',
    category: 'Verse',
    userName: 'Ahmad Al-Rashid'
  },
  {
    caption: 'Dua for protection: "O Allah, I seek refuge in You from anxiety and sorrow, weakness and laziness, miserliness and cowardice, the burden of debts and from being overpowered by men."',
    category: 'Dua',
    userName: 'Fatima Zahra'
  },
  {
    caption: 'Remember: Your worth is not determined by what others think of you, but by what Allah knows about you. Stay true to yourself and your faith.',
    category: 'Motivation',
    userName: 'Omar Hassan'
  },
  {
    caption: 'Hadith reminder: "The best of people are those who are most beneficial to people." Let\'s make it our goal to bring benefit to at least one person today.',
    category: 'Reflection',
    userName: 'Aisha Bint Ali'
  },
  {
    caption: 'Quran 3:139 - "So do not weaken and do not grieve, and you will be superior if you are believers." Have faith in Allah\'s plan and stay strong.',
    category: 'Verse',
    userName: 'Yusuf Abdullah'
  },
  {
    caption: 'Morning dua: "O Allah, I have reached the morning and call You to witness, and the bearers of Your Throne, and Your angels, and all Your creation, that You are Allah, there is no deity but You alone, with no partner, and that Muhammad is Your servant and messenger."',
    category: 'Dua',
    userName: 'Ahmad Al-Rashid'
  },
  {
    caption: 'Motivation: Don\'t wait for the perfect moment. Start where you are, use what you have, and do what you can. Allah will take care of the rest.',
    category: 'Motivation',
    userName: 'Fatima Zahra'
  },
  {
    caption: 'Reflection on gratitude: When you focus on what you have, you attract more blessings. When you focus on what you lack, you attract more lack. Count your blessings today.',
    category: 'Reflection',
    userName: 'Omar Hassan'
  },
  {
    caption: 'Quran 65:3 - "And whoever relies upon Allah - then He is sufficient for him." Trust in Allah completely. He is enough for you.',
    category: 'Verse',
    userName: 'Aisha Bint Ali'
  },
  {
    caption: 'Evening dua: "O Allah, I have reached the evening and call You to witness, and the bearers of Your Throne, and Your angels, and all Your creation, that You are Allah, there is no deity but You alone, with no partner, and that Muhammad is Your servant and messenger."',
    category: 'Dua',
    userName: 'Yusuf Abdullah'
  }
];

const sampleStories = [
  {
    content: 'Just completed my morning dhikr. Starting the day with remembrance of Allah brings peace to the heart. May Allah accept.',
    mediaType: 'text',
    userName: 'Ahmad Al-Rashid'
  },
  {
    content: 'Shared a meal with a neighbor today. Small acts of kindness make a big difference. Barakallahu feekum.',
    mediaType: 'text',
    userName: 'Fatima Zahra'
  },
  {
    content: 'Reading Quran before bed. There\'s nothing more peaceful than ending the day with the words of Allah.',
    mediaType: 'text',
    userName: 'Omar Hassan'
  },
  {
    content: 'Helped someone with their groceries today. The Prophet (SAW) said: "The best of people are those who are most beneficial to people."',
    mediaType: 'text',
    userName: 'Aisha Bint Ali'
  },
  {
    content: 'Grateful for another day of blessings. Alhamdulillah for everything, even the challenges that make us stronger.',
    mediaType: 'text',
    userName: 'Yusuf Abdullah'
  },
  {
    content: 'Attended a halaqa today. Learning and growing together with the community. May Allah increase us in knowledge.',
    mediaType: 'text',
    userName: 'Ahmad Al-Rashid'
  },
  {
    content: 'Made dua for the Ummah today. May Allah ease the suffering of our brothers and sisters around the world.',
    mediaType: 'text',
    userName: 'Fatima Zahra'
  }
];

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('🗑️  Clearing existing data...');
    await Post.deleteMany({});
    await Story.deleteMany({});
    console.log('✅ Cleared existing posts and stories');

    // Create or get users
    console.log('👥 Creating/updating users...');
    const users = [];
    for (const userData of sampleUsers) {
      let user = await User.findOne({ email: userData.email });
      if (!user) {
        user = await User.create(userData);
        console.log(`✅ Created user: ${user.name}`);
      } else {
        console.log(`ℹ️  User already exists: ${user.name}`);
      }
      users.push(user);
    }

    // Create posts
    console.log('📝 Creating posts...');
    const posts = [];
    for (const postData of samplePosts) {
      const user = users.find(u => u.name === postData.userName);
      if (user) {
        const post = await Post.create({
          userId: user._id,
          caption: postData.caption,
          category: postData.category,
          userName: user.name,
          userProfilePic: user.profilePic,
          createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000) // Random date within last 7 days
        });
        posts.push(post);
      }
    }
    console.log(`✅ Created ${posts.length} posts`);

    // Add likes and duas to posts
    console.log('❤️  Adding likes and duas...');
    for (const post of posts) {
      // Randomly add likes from different users
      const numLikes = Math.floor(Math.random() * 4) + 1; // 1-4 likes
      const likers = users.filter(u => u._id.toString() !== post.userId.toString())
        .sort(() => 0.5 - Math.random())
        .slice(0, numLikes);
      post.likes = likers.map(u => u._id);
      
      // Randomly add duas
      if (Math.random() > 0.5) { // 50% chance
        const numDuas = Math.floor(Math.random() * 3) + 1; // 1-3 duas
        const duaGivers = users.filter(u => u._id.toString() !== post.userId.toString())
          .sort(() => 0.5 - Math.random())
          .slice(0, numDuas);
        post.duas = duaGivers.map(u => u._id);
      }
      
      await post.save();
    }
    console.log('✅ Added likes and duas to posts');

    // Add comments to some posts
    console.log('💬 Adding comments...');
    const comments = [
      'MashaAllah, beautiful reminder!',
      'Barakallahu feekum for sharing this.',
      'This came at the perfect time. Jazakallahu khairan.',
      'May Allah reward you for this reminder.',
      'Beautiful reflection. May Allah accept.',
      'This resonates with me. Thank you for sharing.',
      'MashaAllah, may Allah bless you.',
      'Such a timely reminder. Barakallahu feekum.'
    ];

    for (let i = 0; i < Math.min(posts.length, 8); i++) {
      const post = posts[i];
      const commenter = users.find(u => u._id.toString() !== post.userId.toString());
      if (commenter && comments[i]) {
        post.comments.push({
          userId: commenter._id,
          text: comments[i],
          userName: commenter.name,
          userProfilePic: commenter.profilePic
        });
        await post.save();
      }
    }
    console.log('✅ Added comments to posts');

    // Create stories
    console.log('📖 Creating stories...');
    const stories = [];
    for (const storyData of sampleStories) {
      const user = users.find(u => u.name === storyData.userName);
      if (user) {
        const story = await Story.create({
          userId: user._id,
          content: storyData.content,
          mediaType: storyData.mediaType,
          userName: user.name,
          userProfilePic: user.profilePic,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours from now
        });
        stories.push(story);
      }
    }
    console.log(`✅ Created ${stories.length} stories`);

    // Add some views to stories
    console.log('👀 Adding story views...');
    for (const story of stories) {
      const viewers = users.filter(u => u._id.toString() !== story.userId.toString())
        .sort(() => 0.5 - Math.random())
        .slice(0, Math.floor(Math.random() * 3)); // 0-2 views
      story.views = viewers.map(u => u._id);
      await story.save();
    }
    console.log('✅ Added views to stories');

    console.log('\n✨ Seed data created successfully!');
    console.log(`📊 Summary:`);
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Posts: ${posts.length}`);
    console.log(`   - Stories: ${stories.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

// Run seed
seedData();

