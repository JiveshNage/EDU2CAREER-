import { Hono } from 'hono';
import * as admin from 'firebase-admin';
import { v4 as uuidv4 } from 'uuid';

// Firebase connection
const USERS_COLLECTION = 'users';
const db = admin.firestore();
const usersCollection = db.collection(USERS_COLLECTION);

// User interface
interface User {

  userId: string; // Unique user ID
  firebaseUid: string; // Firebase UID
  email: string;
  name: string;
  phone?: string;
  district?: string;
  currentClass?: string;
  stream?: string;
  schoolCollege?: string;
  profilePhoto?: string; // Cloudinary URL
  dateOfBirth?: string;
  gender?: string;
  category?: string;
  fatherName?: string;
  motherName?: string;
  familyIncome?: string;
  address?: string;
  pincode?: string;
  careerInterests?: string[];
  achievements?: string;
  skills?: string[];
  totalPoints?: number;
  profileCompletion?: number;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  lastLoginAt?: Date;
}

const app = new Hono();

// Helper function to calculate profile completion
function calculateProfileCompletion(user: Partial<User>): number {
  const fields = [
    user.name,
    user.email,
    user.phone,
    user.district,
    user.currentClass,
    user.stream,
    user.schoolCollege,
    user.dateOfBirth,
    user.gender,
    user.address,
    user.profilePhoto
  ];
  
  const completedFields = fields.filter(field => field && field.toString().trim() !== '').length;
  return Math.round((completedFields / fields.length) * 100);
}

// Create or update user
app.post('/users', async (c) => {
  try {
    const userData = await c.req.json();
    const firebaseUid = userData.uid || userData.firebaseUid;

    if (!firebaseUid) {
      return c.json({ error: 'Firebase UID (uid) is required' }, 400);
    }
    
    const userRef = usersCollection.doc(firebaseUid);
    const userDoc = await userRef.get();

    const data: Partial<User> = {
      firebaseUid,
      email: userData.email,
      name: userData.name,
      phone: userData.phone,
      district: userData.district,
      currentClass: userData.currentClass,
      stream: userData.stream,
      schoolCollege: userData.schoolCollege,
      profilePhoto: userData.profilePhoto,
      dateOfBirth: userData.dateOfBirth,
      gender: userData.gender,
      category: userData.category,
      fatherName: userData.fatherName,
      motherName: userData.motherName,
      familyIncome: userData.familyIncome,
      address: userData.address,
      pincode: userData.pincode,
      careerInterests: userData.careerInterests || [],
      achievements: userData.achievements || '',
      skills: userData.skills || [],
      isActive: true,
      updatedAt: new Date(),
    };

    if (userDoc.exists) {
      // Update existing user
      const existingData = userDoc.data() as User;
      const updatedData = { ...existingData, ...data };
      updatedData.profileCompletion = calculateProfileCompletion(updatedData);
      
      await userRef.update(updatedData);
      return c.json({ success: true, user: updatedData });
    } else {
      // Create new user
      const userId = uuidv4();
      const newUser: User = {
        ...data,
        userId,
        totalPoints: 0,
        createdAt: new Date(),
        lastLoginAt: new Date(),
        profileCompletion: 0,
      } as User;
      
      newUser.profileCompletion = calculateProfileCompletion(newUser);
      
      await userRef.set(newUser);
      return c.json({ success: true, user: newUser });
    }
  } catch (error) {
    console.error('Error creating/updating user:', error);
    return c.json({ error: 'Failed to create or update user' }, 500);
  }
});

// Get user by Firebase UID
app.get('/users/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const userRef = usersCollection.doc(id);
    const userDoc = await userRef.get();
    
    if (!userDoc.exists) {
      // If not found by firebaseUid, try searching by userId field
      const querySnapshot = await usersCollection.where('userId', '==', id).limit(1).get();
      if (querySnapshot.empty) {
        return c.json({ error: 'User not found' }, 404);
      }
      const user = querySnapshot.docs[0].data();
      // Update last login time
      await querySnapshot.docs[0].ref.update({ lastLoginAt: new Date() });
      return c.json(user);
    }
    
    // Update last login time
    await userRef.update({ lastLoginAt: new Date() });
    
    return c.json(userDoc.data());
  } catch (error) {
    console.error('Error fetching user:', error);
    return c.json({ error: 'Failed to fetch user' }, 500);
  }
});

// Update user profile
app.put('/users/:id', async (c) => {
  try {
    const id = c.req.param('id'); // This should be firebaseUid
    const updateData = await c.req.json();
    
    const userRef = usersCollection.doc(id);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      return c.json({ error: 'User not found' }, 404);
    }
    
    // Remove fields that shouldn't be updated directly
    delete updateData.userId;
    delete updateData.firebaseUid;
    delete updateData.createdAt;
    
    // Add updated timestamp
    updateData.updatedAt = new Date();
    
    const existingUser = userDoc.data() as User;
    const mergedData = { ...existingUser, ...updateData };
    updateData.profileCompletion = calculateProfileCompletion(mergedData);
    
    await userRef.update(updateData);
    
    const updatedUser = await userRef.get();
    return c.json({ success: true, user: updatedUser.data() });
    
  } catch (error) {
    console.error('Error updating user:', error);
    return c.json({ error: 'Failed to update user' }, 500);
  }
});

// Delete user (soft delete)
app.delete('/users/:id', async (c) => {
  try {
    const id = c.req.param('id'); // This should be firebaseUid
    
    const userRef = usersCollection.doc(id);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      return c.json({ error: 'User not found' }, 404);
    }

    await userRef.update({
      isActive: false,
      updatedAt: new Date()
    });
    
    return c.json({ success: true, message: 'User deactivated successfully' });
    
  } catch (error) {
    console.error('Error deleting user:', error);
    return c.json({ error: 'Failed to delete user' }, 500);
  }
});

// Get all users (admin endpoint)
app.get('/users', async (c) => {
  try {
    const limit = parseInt(c.req.query('limit') || '10');
    const startAfter = c.req.query('startAfter'); // Use document ID for cursor-based pagination
    
    let query = usersCollection
      .where('isActive', '==', true)
      .orderBy('createdAt', 'desc')
      .limit(limit);

    if (startAfter) {
      const startAfterDoc = await usersCollection.doc(startAfter).get();
      if (startAfterDoc.exists) {
        query = query.startAfter(startAfterDoc);
      }
    }
    
    const snapshot = await query.get();
    const users = snapshot.docs.map(doc => doc.data());

    // For total count, you might need a separate mechanism in Firestore for large collections
    // For now, this is a simplified version.
    
    return c.json({
      users,
      nextCursor: users.length === limit ? snapshot.docs[snapshot.docs.length - 1].id : null
    });
    
  } catch (error) {
    console.error('Error fetching users:', error);
    return c.json({ error: 'Failed to fetch users' }, 500);
  }
});

// Search users by name (prefix search)
app.get('/users/search/:query', async (c) => {
  try {
    const query = c.req.param('query');
    
    const snapshot = await usersCollection
      .where('isActive', '==', true)
      .where('name', '>=', query)
      .where('name', '<=', query + '\uf8ff')
      .limit(20)
      .get();
      
    const users = snapshot.docs.map(doc => doc.data());
    
    return c.json(users);
    
  } catch (error) {
    console.error('Error searching users:', error);
    return c.json({ error: 'Failed to search users' }, 500);
  }
});


export default app;
