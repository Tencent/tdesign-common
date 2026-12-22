/**
 * 回退事件处理函数
 *
 * @returns `true` 或者不返回表示已处理，`false` 表示未处理。
 */
export type BackHandler = () => boolean | void;

type Unregister = () => void;

/**
 * 回退事件分发器
 * @example
 * ```ts
 * const dispatcher: BackDispatcher
 * const unregister = dispatcher.pushHandler(() => {
 *   console.log('user pressed back')
 * })
 * ```
 * @param handler 回退事件处理函数
 * @returns 取消注册函数
 */
export interface BackDispatcher {
  pushHandler(handler: BackHandler): Unregister;
}

export interface GeneralBackDispatcher extends BackDispatcher {
  /**
   * 触发回退事件
   *
   * @returns `true` 表示已处理，`false` 表示未处理。
   */
  fireBackEvent(): boolean;
  getSize(): number;
}

/**
 * 创建通用回退事件分发器，可接入任何框架。
 *
 * @example
 * ```ts
 * const dispatcher: GeneralBackDispatcher = createGeneralBackDispatcher()
 * const unregisterFirst = dispatcher.pushHandler(() => {
 *   console.log('handle first back')
 * })
 * const unregisterSecond = dispatcher.pushHandler(() => {
 *   console.log('handle second back')
 *   unregisterSecond()
 * })
 * const unregisterThird = dispatcher.pushHandler(() => {
 *   console.log('handle third back')
 *   return false
 * })
 *
 * dispatcher.fireBackEvent()
 * // handle third back
 * // handle second back
 * dispatcher.fireBackEvent()
 * // handle third back
 * // handle first back
 * dispatcher.fireBackEvent()
 * // handle third back
 * // handle first back
 * unregisterThird()
 * unregisterFirst()
 * ```
 */
export function createGeneralBackDispatcher(): GeneralBackDispatcher {
  const stack: { handler: BackHandler }[] = [];

  return {
    pushHandler(handler) {
      // handler 可能会重复添加，因此需要包裹在对象中，防止取消注册时删除错误位置的 handler
      const entry = { handler };
      stack.push(entry);
      return () => {
        const index = stack.indexOf(entry);
        if (index !== -1) stack.splice(index, 1);
      };
    },

    fireBackEvent() {
      if (stack.length === 0) return false;
      for (const entry of stack.slice().reverse()) {
        if (!stack.includes(entry)) {
          continue;
        }
        if (entry.handler() !== false) {
          return true;
        }
      }
      return false;
    },

    getSize() {
      return stack.length;
    },
  };
}
