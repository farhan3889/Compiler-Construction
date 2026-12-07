
CC = gcc
FLEX = flex
BISON = bison

CFLAGS = -Wall -Wextra -g -Iinclude

TARGET = codepilot

all: $(TARGET)

parser.tab.c parser.tab.h: src/parser/parser.y
	$(BISON) -d -o parser.tab.c src/parser/parser.y

lex.yy.c: src/lexer/lexer.l parser.tab.h
	$(FLEX) -o lex.yy.c src/lexer/lexer.l

main.o: src/main.c include/ast.h include/symbol_table.h include/semantic.h include/tac.h
	$(CC) $(CFLAGS) -c src/main.c -o main.o

ast.o: src/ast/ast.c include/ast.h
	$(CC) $(CFLAGS) -c src/ast/ast.c -o ast.o

symbol_table.o: src/symbol_table/symbol_table.c include/symbol_table.h
	$(CC) $(CFLAGS) -c src/symbol_table/symbol_table.c -o symbol_table.o

semantic.o: src/semantic/semantic.c include/semantic.h include/ast.h
	$(CC) $(CFLAGS) -c src/semantic/semantic.c -o semantic.o

tac.o: src/tac/tac.c include/tac.h include/ast.h
	$(CC) $(CFLAGS) -c src/tac/tac.c -o tac.o

parser.tab.o: parser.tab.c include/ast.h include/symbol_table.h
	$(CC) $(CFLAGS) -c parser.tab.c -o parser.tab.o

lex.yy.o: lex.yy.c
	$(CC) $(CFLAGS) -c lex.yy.c -o lex.yy.o

$(TARGET): main.o ast.o symbol_table.o semantic.o tac.o parser.tab.o lex.yy.o
	$(CC) $(CFLAGS) -o $(TARGET) main.o ast.o symbol_table.o semantic.o tac.o parser.tab.o lex.yy.o

clean:
	rm -f *.o parser.tab.c parser.tab.h lex.yy.c $(TARGET)

.PHONY: all clean
