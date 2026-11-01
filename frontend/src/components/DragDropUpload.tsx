'use client';

import { useState, useCallback } from 'react';
import { UploadCloud, File as FileIcon, X, CheckCircle } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { SortableItem } from './SortableItem';
import FilePreview from './FilePreview';

interface DragDropUploadProps {
  onFilesSelected: (files: File[]) => void;
  multiple?: boolean;
  accept?: string;
  maxFiles?: number;
}

export default function DragDropUpload({ 
  onFilesSelected, 
  multiple = false, 
  accept = '.pdf',
  maxFiles = 10 
}: DragDropUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  // Configure Dnd-Kit sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Need 5px of movement to start drag (allows clicking buttons inside item)
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const fileArray = Array.from(files);
    
    // Check max files if multiple
    const toAdd = multiple ? fileArray.slice(0, maxFiles) : [fileArray[0]];
    setSelectedFiles(toAdd);
    onFilesSelected(toAdd);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  }, [multiple, maxFiles, onFilesSelected]);

  const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  };

  const removeFile = (index: number) => {
    const newFiles = [...selectedFiles];
    newFiles.splice(index, 1);
    setSelectedFiles(newFiles);
    onFilesSelected(newFiles);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = selectedFiles.findIndex((f) => `${f.name}-${f.size}` === active.id);
      const newIndex = selectedFiles.findIndex((f) => `${f.name}-${f.size}` === over.id);

      const newFiles = arrayMove(selectedFiles, oldIndex, newIndex);
      setSelectedFiles(newFiles);
      onFilesSelected(newFiles);
    }
  };

  return (
    <div className="w-full">
      {selectedFiles.length === 0 ? (
        <div 
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          className={`border-4 border-dashed rounded-3xl p-16 text-center transition-all duration-300 flex flex-col items-center justify-center ${
            isDragging 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-blue-100 bg-white hover:bg-gray-50'
          }`}
        >
          <div className={`p-4 rounded-full mb-6 ${isDragging ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`}>
            <UploadCloud className="w-12 h-12" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            {isDragging ? 'Drop files here' : 'Choose files or drag & drop'}
          </h3>
          <p className="text-gray-500 mb-8">
            Supported formats: {accept}
          </p>
          <label className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30 cursor-pointer">
            Select Files
            <input 
              type="file" 
              className="hidden" 
              multiple={multiple} 
              accept={accept}
              onChange={onFileInputChange}
            />
          </label>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-xl shadow-blue-900/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <CheckCircle className="text-green-500 w-6 h-6" />
              Files Selected ({selectedFiles.length})
            </h3>
            <button 
              onClick={() => { setSelectedFiles([]); onFilesSelected([]); }}
              className="text-sm text-red-500 hover:text-red-600 font-medium"
            >
              Clear all
            </button>
          </div>
          
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext 
              items={selectedFiles.map(f => `${f.name}-${f.size}`)}
              strategy={rectSortingStrategy}
            >
              <div className="flex flex-wrap gap-4 max-h-96 overflow-y-auto p-1">
                {selectedFiles.map((f, i) => (
                  <SortableItem key={`${f.name}-${f.size}`} id={`${f.name}-${f.size}`}>
                    <FilePreview file={f} onRemove={() => removeFile(i)} />
                  </SortableItem>
                ))}
              </div>
            </SortableContext>
          </DndContext>
        </div>
      )}
    </div>
  );
}
