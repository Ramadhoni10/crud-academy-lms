import React from "react";
import { Clock, BookOpen } from "lucide-react";

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden group border border-gray-200">
      <div
        className={`${course.image} h-48 flex items-center justify-center text-white relative`}
      >
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity"></div>
        <div className="text-6xl font-bold opacity-50">
          {course.title.charAt(0)}
        </div>
      </div>

      <div className="p-5">
        <h4 className="font-bold text-gray-800 mb-2 text-lg group-hover:text-blue-600 transition-colors">
          {course.title}
        </h4>
        <p className="text-sm text-gray-600 mb-4">by {course.instructor}</p>

        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-600 font-medium">Progress</span>
            <span className="font-bold text-gray-800">{course.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all shadow-sm"
              style={{ width: `${course.progress}%` }}
            ></div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500 mb-4 bg-gray-50 p-3 rounded-xl">
          <span className="flex items-center gap-1">
            <Clock size={14} /> {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen size={14} /> {course.lessons} lessons
          </span>
          <span className="flex items-center gap-1">⭐ {course.rating}</span>
        </div>

        <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all transform hover:scale-105">
          Continue Learning
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
