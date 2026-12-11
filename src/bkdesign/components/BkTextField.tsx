import { forwardRef, type InputHTMLAttributes } from 'react';

/**
 * bk-textfield — 通用单行文本输入件。
 *
 * 结构提供 md(高 32)、lg(高 40)与 display(高 40、标题字)三档,焦点态只保留中性令牌描边
 * `--bk-color-line-focus`。字重默认 500;
 * 标题型字段(查看态与编辑态字重需一致,如对话顶部标题)传 `strong` 用 600。
 * 透传其余原生 input 属性 + ref。样式见 styles/bk-textfield.css。
 */
export interface BkTextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** md=32px(默认),lg=40px；display=40px 高、20px 标题字号，用于行内标题编辑。 */
  size?: 'md' | 'lg' | 'display';
  /** 600 字重,用于标题型字段(让查看/编辑两态字重一致)。默认 500。 */
  strong?: boolean;
}

export const BkTextField = forwardRef<HTMLInputElement, BkTextFieldProps>(
  function BkTextField({ size = 'md', strong, className, ...rest }, ref) {
    const classes = ['bk-textfield', `bk-textfield--${size}`];
    if (strong) classes.push('bk-textfield--strong');
    if (className) classes.push(className);
    return <input ref={ref} className={classes.join(' ')} {...rest} />;
  },
);
