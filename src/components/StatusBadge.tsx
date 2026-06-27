import React from 'react';
import type { BookingStatus, ServiceStatus, MessageStatus } from '../types';

type Status = BookingStatus | ServiceStatus | MessageStatus;

const DOT: Record<string, string> = {
  pending:   '●',
  approved:  '●',
  rejected:  '●',
  completed: '●',
  active:    '●',
  inactive:  '●',
  unread:    '●',
  read:      '●',
};

const LABEL: Record<string, string> = {
  pending:   'Pending',
  approved:  'Approved',
  rejected:  'Rejected',
  completed: 'Completed',
  active:    'Active',
  inactive:  'Inactive',
  unread:    'Unread',
  read:      'Read',
};

interface StatusBadgeProps {
  status: Status;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => (
  <span className={`badge badge-${status}`}>
    <span>{DOT[status]}</span>
    {LABEL[status] ?? status}
  </span>
);

export default StatusBadge;
