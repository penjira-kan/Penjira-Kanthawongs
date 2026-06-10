export type UserRole = "teacher" | "student";

export interface UserProfile {
  uid: string;
  email: string;
  role: UserRole;
  displayName: string;
  isAnonymous: boolean;
  createdAt: any; // Can be Timestamp or number
}

export interface Class {
  classId: string;
  teacherId: string;
  name: string;
  code: string;
  currentRound: number;
  status: "active" | "ended";
  createdAt: any;
}

export interface ClassMember {
  memberId: string;
  classId: string;
  studentId: string;
  joinedAt: any;
}

export interface GameRound {
  roundId: string;
  classId: string;
  roundNumber: number;
  marketScenario: string;
  status: "pending" | "active" | "completed";
  createdAt: any;
}

export interface Investment {
  investmentId: string;
  classId: string;
  roundNumber: number;
  studentId: string;
  cashRemaining: number;
  assetsAllocated: Record<string, number>;
  submittedAt: any;
}

export interface Ranking {
  rankingId: string;
  classId: string;
  studentId: string;
  studentEmail: string;
  totalValue: number;
  rank: number;
  updatedAt: any;
}
