import React from 'react';
import { useDrop } from 'react-dnd';

import { useFormStore } from '@/stores/formStore';
import type { DragItem } from '@/types';

import { DRAG_CONFIG } from './constants';

interface InsertIndicatorProps {
  isVisible: boolean;
  /** 插入位置的索引 */
  insertIndex?: number;
  /** 父组件 ID，undefined 表示根级别 */
  insertParentId?: string;
}

const InsertIndicator: React.FC<InsertIndicatorProps> = ({
  isVisible,
  insertIndex = 0,
  insertParentId,
}) => {
  const { addComponent, setInsertPosition } = useFormStore();

  const [, drop] = useDrop({
    accept: DRAG_CONFIG.ACCEPT_TYPE,
    drop: (item: DragItem, monitor) => {
      if (monitor.didDrop()) return;
      if (item.type) {
        addComponent(item.type, insertIndex, insertParentId);
        setInsertPosition(null);
      }
    },
    hover: (_item: DragItem, monitor) => {
      if (!monitor.isOver({ shallow: DRAG_CONFIG.SHALLOW_DROP })) return;
      setInsertPosition({ index: insertIndex, parentId: insertParentId });
    },
    collect: (monitor) => ({
      isOver: monitor.isOver({ shallow: DRAG_CONFIG.SHALLOW_DROP }),
    }),
    canDrop: () => true,
  });

  // 始终渲染 drop 区域以接收 hover，否则无法在「组合与普通组件之间」插入
  return (
    <div
      css={{
        position: 'relative' as const,
        flexShrink: 0,
        cursor: 'copy',
        // 零高度占位，不增加布局间隙；hit 区域用 absolute 扩展
        height: 0,
        minHeight: 0,
        margin: 0,
        '& .drop-hit-area': {
          position: 'absolute' as const,
          left: 0,
          right: 0,
          top: -6,
          height: 12,
          zIndex: 1,
        },
        '& .indicator-line': {
          height: '2px',
          background: '#2563eb',
          margin: '5px 0',
          position: 'relative' as const,
          pointerEvents: 'none' as const,
          '&::before': {
            content: '""',
            position: 'absolute',
            left: 0,
            top: '-3px',
            width: '8px',
            height: '8px',
            border: '2px solid #2563eb',
            background: '#fff',
            borderRadius: '50%',
          },
        },
      }}
    >
      <div ref={drop} className='drop-hit-area' aria-hidden />
      {isVisible && <div className='indicator-line' />}
    </div>
  );
};

export default InsertIndicator;
