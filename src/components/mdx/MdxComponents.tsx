import React from 'react';
import { CodeBlock } from './CodeBlock';
import { Checkpoint } from './Checkpoint';
import {
  BinarySearchVisualizer,
  ConsistentHashingVisualizer,
  CpuSchedulerVisualizer,
  CssLayoutVisualizer,
  DoubleEntryLedgerVisualizer,
  EventLoopVisualizer,
  GitBranchingVisualizer,
  HashMapVisualizer,
  KafkaPartitionVisualizer,
  RagEvalGateVisualizer,
  RagPipelineVisualizer,
  SeatHoldConcurrencyVisualizer,
  SparkSkewVisualizer,
  SqlJoinsVisualizer,
  TcpHandshakeVisualizer
} from './Visualizers';

export function Callout({
  type = 'info',
  title,
  children
}: {
  type?: 'info' | 'tip' | 'warning';
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`callout callout-${type}`}>
      {title && <div className="callout-title">{title}</div>}
      <div>{children}</div>
    </div>
  );
}

export function LegacyVsModern({
  title = 'Outdated vs. Modern Reality',
  legacy,
  modern
}: {
  title?: string;
  legacy: string;
  modern: string;
}) {
  return (
    <div className="callout callout-warning">
      <div className="callout-title">{title}</div>
      <p style={{ margin: '0.25rem 0', fontSize: '0.88em', color: 'var(--muted-foreground)' }}>
        <strong>Legacy:</strong> {legacy}
      </p>
      <p style={{ margin: '0.35rem 0 0', fontSize: '0.94em', color: 'var(--foreground)' }}>
        <strong>Modern:</strong> {modern}
      </p>
    </div>
  );
}

interface CodeElementProps {
  children?: string;
  className?: string;
}

export const mdxComponents = {
  Callout,
  LegacyVsModern,
  Checkpoint,
  HashMapVisualizer,
  EventLoopVisualizer,
  SqlJoinsVisualizer,
  CpuSchedulerVisualizer,
  BinarySearchVisualizer,
  ConsistentHashingVisualizer,
  RagPipelineVisualizer,
  TcpHandshakeVisualizer,
  GitBranchingVisualizer,
  SparkSkewVisualizer,
  KafkaPartitionVisualizer,
  CssLayoutVisualizer,
  DoubleEntryLedgerVisualizer,
  RagEvalGateVisualizer,
  SeatHoldConcurrencyVisualizer,
  pre: (props: { children?: React.ReactElement<CodeElementProps> }) => {
    const child = props.children;
    if (!child || typeof child !== 'object') return <pre>{props.children}</pre>;
    const className = child.props?.className || '';
    const lang = className.replace('language-', '') || 'text';
    const raw = typeof child.props?.children === 'string' ? child.props.children.trimEnd() : '';
    return <CodeBlock code={raw} lang={lang} />;
  }
};
