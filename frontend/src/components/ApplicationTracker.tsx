import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, GripVertical } from 'lucide-react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const initialColumns = {
  applied: {
    name: 'Applied',
    items: [
      { id: '1', collegeName: 'GDC Srinagar', course: 'B.Sc CS' },
      { id: '2', collegeName: 'GDC Jammu', course: 'B.Com' },
    ],
  },
  inReview: {
    name: 'In Review',
    items: [
        { id: '3', collegeName: 'GDC Baramulla', course: 'B.A Pol Sci' },
    ],
  },
  accepted: {
    name: 'Accepted',
    items: [],
  },
  rejected: {
    name: 'Rejected',
    items: [],
  },
};

const columnColors = {
    applied: "bg-blue-100",
    inReview: "bg-yellow-100",
    accepted: "bg-green-100",
    rejected: "bg-red-100",
}

export function ApplicationTracker() {
  const [columns, setColumns] = useState(initialColumns);

  const onDragEnd = (result, columns, setColumns) => {
    if (!result.destination) return;
    const { source, destination } = result;

    if (source.droppableId !== destination.droppableId) {
      const sourceColumn = columns[source.droppableId];
      const destColumn = columns[destination.droppableId];
      const sourceItems = [...sourceColumn.items];
      const destItems = [...destColumn.items];
      const [removed] = sourceItems.splice(source.index, 1);
      destItems.splice(destination.index, 0, removed);
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...sourceColumn,
          items: sourceItems,
        },
        [destination.droppableId]: {
          ...destColumn,
          items: destItems,
        },
      });
    } else {
      const column = columns[source.droppableId];
      const copiedItems = [...column.items];
      const [removed] = copiedItems.splice(source.index, 1);
      copiedItems.splice(destination.index, 0, removed);
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...column,
          items: copiedItems,
        },
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 md:p-6">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 mb-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-800">Application Tracker</h1>
                <p className="text-gray-500">Manage your college applications with a drag-and-drop interface.</p>
            </div>
            <Button className="flex items-center space-x-2">
                <Plus className="w-4 h-4"/>
                <span>Add New Application</span>
            </Button>
        </header>

        <DragDropContext onDragEnd={result => onDragEnd(result, columns, setColumns)}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                {Object.entries(columns).map(([columnId, column], index) => (
                <Droppable key={columnId} droppableId={columnId}>
                    {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`rounded-lg p-4 transition-colors ${snapshot.isDraggingOver ? 'bg-gray-200' : 'bg-gray-100'}`}>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-semibold text-gray-700">{column.name}</h2>
                            <Badge variant="secondary">{column.items.length}</Badge>
                        </div>

                        <div className="space-y-4 h-full min-h-[200px]">
                        {column.items.map((item, index) => (
                            <Draggable key={item.id} draggableId={item.id} index={index}>
                            {(provided, snapshot) => (
                                <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`p-4 rounded-lg shadow-sm bg-white border-l-4 ${ snapshot.isDragging ? 'shadow-lg' : ''} border-blue-500 flex items-center`}>
                                    <GripVertical className="text-gray-400 mr-2"/>
                                    <div>
                                        <h3 className="font-medium text-sm">{item.collegeName}</h3>
                                        <p className="text-xs text-gray-500">{item.course}</p>
                                    </div>
                                </div>
                            )}
                            </Draggable>
                        ))}
                        {provided.placeholder}
                        </div>
                    </div>
                    )}
                </Droppable>
                ))}

            </div>
        </DragDropContext>
    </div>
  );
}
