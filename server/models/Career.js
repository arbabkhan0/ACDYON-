/**
 * models/Career.js
 * Mongoose schema for a NaviQuest career track.
 *
 * NOTE: The seed data in utils/seed.js is product-demo content only.
 * It is NOT derived from real user statistics or employment data.
 */

import mongoose from 'mongoose';

// ─── Sub-schema: a single roadmap phase ────────────────────────────────────
const RoadmapPhaseSchema = new mongoose.Schema(
  {
    phase: {
      type: Number,
      required: [true, 'Phase number is required'],
      min: [1, 'Phase must be at least 1'],
    },
    title: {
      type: String,
      required: [true, 'Phase title is required'],
      trim: true,
      maxlength: [100, 'Phase title cannot exceed 100 characters'],
    },
    topics: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => arr.length > 0,
        message: 'Each roadmap phase must have at least one topic',
      },
    },
  },
  { _id: false }
);

// ─── Sub-schema: a skill-gap entry ─────────────────────────────────────────
const SkillGapSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
    },
    // Percentage (0-100): how much of this skill learners typically still need to acquire.
    // Demo value — not a real statistic.
    gapPercent: {
      type: Number,
      required: [true, 'Gap percent is required'],
      min: [0, 'Gap percent cannot be negative'],
      max: [100, 'Gap percent cannot exceed 100'],
    },
  },
  { _id: false }
);

// ─── Main Career Schema ────────────────────────────────────────────────────
const CareerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Career title is required'],
      trim: true,
      unique: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },

    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens'],
    },

    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },

    // Core skills associated with this career track
    skills: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => arr.length >= 1,
        message: 'At least one skill is required',
      },
    },

    // Demo skill-gap data — illustrative only, not real statistics
    skillGap: {
      type: [SkillGapSchema],
      default: [],
    },

    // The single highest-priority skill learners should focus on next
    nextFocus: {
      type: String,
      required: [true, 'nextFocus is required'],
      trim: true,
    },

    // Ordered learning roadmap phases for this career
    roadmap: {
      type: [RoadmapPhaseSchema],
      default: [],
    },

    // Lucide icon name (e.g. "Code2", "BarChart2") — resolved on the frontend
    icon: {
      type: String,
      default: 'Briefcase',
      trim: true,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
    versionKey: false,
  }
);

const Career = mongoose.model('Career', CareerSchema);

export default Career;
