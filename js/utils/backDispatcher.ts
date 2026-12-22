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
  const handlerStack: BackHandler[] = [];

  return {
    pushHandler(handler) {
      handlerStack.push(handler);
      return () => {
        const index = handlerStack.indexOf(handler);
        if (index !== -1) handlerStack.splice(index, 1);
      };
    },

    fireBackEvent() {
      if (handlerStack.length === 0) return false;
      for (const handler of handlerStack.slice().reverse()) {
        if (!handlerStack.includes(handler)) {
          continue;
        }
        if (handler() !== false) {
          return true;
        }
      }
      return false;
    },

    getSize() {
      return handlerStack.length;
    },
  };
}
