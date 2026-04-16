import mongoose from 'mongoose';
import Asset from './models/Asset';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cto-hub';

const dropIndexes = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected. Dropping indexes on Asset collection...');
    
    // Drop all indexes on the assets collection to clear the bad text index
    await Asset.collection.dropIndexes();
    console.log('Indexes dropped.');

    // Mongoose will recreate the indexes automatically based on the new schema definition
    console.log('Rebuilding indexes...');
    await Asset.syncIndexes();
    console.log('Indexes synced successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error dropping indexes:', error);
    process.exit(1);
  }
};

dropIndexes();
