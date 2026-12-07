import { describe, expect, test } from 'vitest'
import mkon, { parse, stringify } from '../src/index.js'

/**
 * Цепочка из четырёх и более кавычек.
 *
 * Открывающий разделитель ''' забирает ПЕРВЫЕ три кавычки, закрывающий —
 * ПОСЛЕДНИЕ три, поэтому «лишние» кавычки по краям принадлежат содержимому:
 *
 *   ''''hello''''  →  "'hello'"
 *   ''''hello'''   →  "'hello"
 *   '''hello''''   →  "hello'"
 *
 * Форматтер обязан выдавать текст, который читается обратно в то же значение.
 */

const rt = (text) => mkon.rt.stringify(mkon.rt.parse(text))

describe('кавычки: цепочка из 4+ кавычек', () => {
    test('по 4 кавычки с обеих сторон — апострофы остаются в значении', () => {
        expect(parse("a:''''hello''''")).toEqual({ a: "'hello'" })
        expect(parse("{ a: ''''hello'''' }")).toEqual({ a: "'hello'" })
    })

    test('4 кавычки только слева или только справа', () => {
        expect(parse("{ a: ''''hello''' }")).toEqual({ a: "'hello" })
        expect(parse("{ a: '''hello'''' }")).toEqual({ a: "hello'" })
    })

    test('5 кавычек — по два апострофа с каждой стороны', () => {
        expect(parse("{ a: '''''hello''''' }")).toEqual({ a: "''hello''" })
    })

    test('значение из одного апострофа — 7 кавычек подряд', () => {
        expect(parse("{ a: ''''''' }")).toEqual({ a: "'" })
    })

    test('многострочный блок не задет: закрывающие кавычки на своей строке', () => {
        const source = "{\n  a: '''\n    'hello'\n    '''\n}\n"
        expect(parse(source)).toEqual({ a: "'hello'" })
    })

    test('stringify по умолчанию даёт читаемый текст и переживает round-trip', () => {
        const out = stringify({ a: "'hello'" })
        expect(out).toBe('{\n  a: "\'hello\'"\n}\n')
        expect(parse(out)).toEqual({ a: "'hello'" })
    })

    test('stringify с одинарными кавычками: блок и round-trip', () => {
        const out = stringify({ a: "'hello'" }, { quoteChar: "'" })
        expect(parse(out)).toEqual({ a: "'hello'" })
    })

    test('rt-формат (как в расширении) читается обратно', () => {
        const out = rt("a:''''hello''''")
        expect(out).toBe('{\n  a: "\'hello\'"\n}\n')
        expect(mkon.rt.parse(out)).toEqual({ a: "'hello'" })
    })
})
