import { initializeApp, cert, ServiceAccount } from "firebase-admin/app";
import { getFirestore, Firestore } from "firebase-admin/firestore";
import serviceAccount from "./serviceAccountKey.json"; 

// 初始化 Firebase
initializeApp({
  credential: cert(serviceAccount as ServiceAccount),
});

const db: Firestore = getFirestore();

// ---------- CRUD 方法 ----------
export async function createDocument<T>(collectionName: string, data: T): Promise<T & { id: string }> {
  const docRef = await db.collection(collectionName).add(data);
  const doc = await docRef.get();
  return { id: docRef.id, ...(doc.data() as T) };
}

export async function getAllDocuments<T extends Record<string, any>>(
  collectionName: string
): Promise<(T & { id: string })[]> {
  const snapshot = await db.collection(collectionName).get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as T) }));
}

export async function getDocumentById<T extends Record<string, any>>(
  collectionName: string,
  id: string
): Promise<(T & { id: string }) | null> {
  const docRef = db.collection(collectionName).doc(id);
  const doc = await docRef.get();
  if (!doc.exists) return null;
  return { id: doc.id, ...(doc.data() as T) };
}

export async function updateDocument<T extends Record<string, any>>(
  collectionName: string,
  id: string,
  data: Partial<T>
): Promise<T & { id: string }> {
  const docRef = db.collection(collectionName).doc(id);
  await docRef.update(data);
  const updatedDoc = await docRef.get();
  return { id: updatedDoc.id, ...(updatedDoc.data() as T) };
}

export async function deleteDocument(collectionName: string, id: string): Promise<void> {
  await db.collection(collectionName).doc(id).delete();
}