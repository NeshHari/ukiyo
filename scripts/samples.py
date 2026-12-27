"""The example code of the website. «x text» marks a part of code by its letter in PARTS."""

PARTS = {"k": "keyword", "f": "function", "F": "function", "t": "type", "T": "type", "s": "string", "n": "constant", "p": "property",
         "b": "builtin", "e": "escape", "m": "module", "c": "comment", "a": "parameter"}      # F and T: where one is defined

SAMPLES = {}

SAMPLES["TypeScript"] = r'''«c // A shop for woodblock prints.»
«k import» { «f readFile» } «k from» «s "node:fs/promises"»

«k const» «n MOST» = «n 36»

«k interface» «T Print» {
  «p title»: «t string»
  «p year»: «t number»
  «p inks»?: «t string»[]
}

«k export async function» «F prints»(«a path»: «t string»): «t Promise»<«t Print»[]> {
  «k const» all: «t Print»[] = «m JSON».«f parse»(«k await» «f readFile»(path, «s "utf8"»))
  «k return» all
    .«f filter»((«a p») => p.«p year» >= «n 1831» && p.«p inks»?.«f includes»(«s "blue"»))
    .«f slice»(«n 0», «n MOST»)
}

«k for» («k const» p «k of» «k await» «f prints»(«s "views.json"»)) {
  «m console».«f log»(«s `${»p.«p title»«s }»«e \t»«s ${»p.«p year»«s }`»)
}
'''

SAMPLES["JavaScript"] = r'''«c // A shop for woodblock prints.»
«k const» «n MOST» = «n 36»

«k class» «T Shop» {
  «p #prints» = []

  «k async» «F load»(«a path») {
    «k const» answer = «k await» «f fetch»(path)
    «k if» (!answer.«p ok») «k throw new» «t Error»(«s `${»path«s }: ${»answer.«p status»«s }`»)
    «b this».«p #prints» = «k await» answer.«f json»()
    «k return» «b this»
  }

  *«F blue»() {
    «k for» («k const» p «k of» «b this».«p #prints»)
      «k if» (p.«p year» >= «n 1831» && p.«p inks»?.«f includes»(«s "blue"»)) «k yield» p
  }
}

«k const» shop = «k await» «k new» «t Shop»().«f load»(«s "views.json"»)

«k for» («k const» { title, year } «k of» [...shop.«f blue»()].«f slice»(«n 0», «n MOST»))
  «m document».«p body».«f append»(«s `${»title«s }»«e \t»«s ${»year«s }»«e \n»«s `»)
'''

SAMPLES["Python"] = r'''«c # A shop for woodblock prints.»
«k from» «m dataclasses» «k import» dataclass, field
«k import» «m json»

«n MOST» = «n 36»


«b @dataclass»(«a frozen»=«n True»)
«k class» «T Print»:
    «p title»: «t str»
    «p year»: «t int» = «n 1831»
    «p inks»: «t list»[«t str»] = «f field»(«a default_factory»=«t list»)

    «k def» «F label»(«b self») -> «t str»:
        «k return» «s f"{»«b self».«p title»«s }»«e \t»«s {»«b self».«p year»«s }"»


«k with» «f open»(«s "views.json"») «k as» file:
    prints = [«t Print»(**p) «k for» p «k in» «m json».«f load»(file)]

«k for» p «k in» prints[:«n MOST»]:
    «k if» «s "blue"» «k in» p.«p inks» «k and» p.«p year» >= «n 1831»:
        «f print»(p.«f label»())
'''

SAMPLES["Rust"] = r'''«c // A shop for woodblock prints.»
«k use» «m std»::«m fmt»;

«k const» «n MOST»: «t usize» = «n 36»;

«b #[derive(Debug, Clone)]»
«k pub struct» «T Print» {
    «p title»: «t String»,
    «p year»: «t u16»,
    «p inks»: «t Vec»<«t String»>,
}

«k impl» «m fmt»::«t Display» «k for» «t Print» {
    «k fn» «F fmt»(&«b self», «a f»: &«k mut» «m fmt»::«t Formatter») -> «m fmt»::«t Result» {
        «b write!»(f, «s "{}»«e \t»«s {}"», «b self».«p title», «b self».«p year»)
    }
}

«k fn» «F blue»(«a prints»: &[«t Print»]) -> «k impl» «t Iterator»<«p Item» = &«t Print»> {
    prints.«f iter»()
        .«f filter»(|«a p»| p.«p year» >= «n 1831» && p.«p inks».«f iter»().«f any»(|«a i»| i == «s "blue"»))
        .«f take»(«n MOST»)
}
'''

SAMPLES["Go"] = r'''«c // Package shop sells woodblock prints.»
«k package» «m shop»

«k import» «s "slices"»

«k const» «n Most» = «n 36»

«k type» «T Print» «k struct» {
    «p Title» «t string»   «s `json:"title"`»
    «p Year»  «t int»      «s `json:"year"`»
    «p Inks»  []«t string» «s `json:"inks"`»
}

«c // Blue finds the prints made with blue ink.»
«k func» «F Blue»(«a prints» []«t Print») []«t Print» {
    «k var» found []«t Print»
    «k for» _, p := «k range» prints {
        «k if» p.«p Year» >= «n 1831» && «m slices».«f Contains»(p.«p Inks», «s "blue"») {
            found = «f append»(found, p)
        }
    }
    «k return» found[:«f min»(«f len»(found), «n Most»)]
}
'''

SAMPLES["C"] = r'''«c /* A shop for woodblock prints. */»
«k #include» «s <stdio.h>»
«k #include» «s <string.h>»

«b #define» «n MOST» «n 36»

«k typedef struct» {
    «k const» «t char» *«p title»;
    «t int» «p year»;
    «k const» «t char» *«p inks»[«n 4»];
} «T Print»;

«k static» «t int» «F has»(«k const» «t Print» *«a p», «k const» «t char» *«a ink») {
    «k for» («t int» i = «n 0»; i < «n 4» && p->«p inks»[i]; i++)
        «k if» («f strcmp»(p->«p inks»[i], ink) == «n 0») «k return» «n 1»;
    «k return» «n 0»;
}

«t void» «F list»(«k const» «t Print» *«a p», «t size_t» «a n») {
    «k for» («t size_t» i = «n 0»; i < n && i < «n MOST»; i++)
        «k if» (p[i].«p year» >= «n 1831» && «f has»(&p[i], «s "blue"»))
            «f printf»(«s "%s»«e \t»«s %d»«e \n»«s "», p[i].«p title», p[i].«p year»);
}
'''

SAMPLES["C++"] = r'''«c // A shop for woodblock prints.»
«k #include» «s <algorithm>»
«k #include» «s <ranges>»
«k #include» «s <string>»
«k #include» «s <vector>»

«k constexpr» «m std»::«t size_t» «n most» = «n 36»;

«k struct» «T Print» {
    «m std»::«t string» «p title»;
    «t int» «p year» = «n 1831»;
    «m std»::«t vector»<«m std»::«t string»> «p inks»;

    «t bool» «F has»(«m std»::«t string_view» «a ink») «k const» {
        «k return» «m std»::«m ranges»::«f find»(«p inks», ink) != «p inks».«f end»();
    }
};

«k auto» «F blue»(«k const» «m std»::«t vector»<«t Print»>& «a prints») {
    «k return» prints
        | «m std»::«m views»::«f filter»([](«k auto»& «a p») { «k return» p.«f has»(«s "blue"»); })
        | «m std»::«m views»::«f take»(«n most»);
}
'''

SAMPLES["C#"] = r'''«c // A shop for woodblock prints.»
«k using» «m System.Collections.Generic»;
«k using» «m System.Linq»;

«k namespace» «m Prints»;

«k public record» «T Print»(«t string» «a Title», «t int» «a Year», «t List»<«t string»> «a Inks»)
{
    «k public override» «t string» «F ToString»() => «s $"{»«p Title»«s }»«e \t»«s {»«p Year»«s }"»;
}

«k public static class» «T Shop»
{
    «k private const» «t int» «n Most» = «n 36»;

    «k public static» «t IEnumerable»<«t Print»> «F Blue»(«k this» «t IEnumerable»<«t Print»> «a prints»)
    {
        «k var» found = «k from» p «k in» prints
                    «k where» p.«p Year» >= «n 1831» && p.«p Inks».«f Contains»(«s "blue"»)
                    «k orderby» p.«p Title»
                    «k select» p;
        «k return» found.«f Take»(«n Most»);
    }
}
'''

SAMPLES["Java"] = r'''«c // A shop for woodblock prints.»
«k package» «m shop»;

«k import» «m java.util».«t List»;
«k import» «m java.util.stream».«t Stream»;

«k public record» «T Print»(«t String» «a title», «t int» «a year», «t List»<«t String»> «a inks») {
    «k static final» «t int» «n MOST» = «n 36»;

    «k public» «F Print» {
        «k if» (title.«f isBlank»()) «k throw new» «t IllegalArgumentException»(«s "No title"»);
    }

    «b @Override»
    «k public» «t String» «F toString»() {
        «k return» «s "%s»«e \t»«s %d"».«f formatted»(title, year);
    }

    «k static» «t Stream»<«t Print»> «F blue»(«t List»<«t Print»> «a prints») {
        «k return» prints.«f stream»()
            .«f filter»(«a p» -> p.«f year»() >= «n 1831» && p.«f inks»().«f contains»(«s "blue"»))
            .«f limit»(«n MOST»);
    }
}
'''

SAMPLES["Kotlin"] = r'''«c // A shop for woodblock prints.»
«k package» «m shop»

«k const val» «n MOST» = «n 36»

«k data class» «T Print»(
    «k val» «p title»: «t String»,
    «k val» «p year»: «t Int» = «n 1831»,
    «k val» «p inks»: «t List»<«t String»> = «f emptyList»(),
) {
    «k override fun» «F toString»() = «s "»«e $»title«e \t$»year«s "»
}

«k fun» «t List»<«t Print»>.«F inked»(«a ink»: «t String»): «t List»<«t Print»> =
    «f filter» { «b it».«p year» >= «n 1831» && ink «k in» «b it».«p inks» }.«f take»(«n MOST»)

«k fun» «F main»() {
    «k val» prints = «f listOf»(
        «t Print»(«s "The Great Wave"», «a inks» = «f listOf»(«s "blue"»)),
        «t Print»(«s "Rain Below the Mountain"»),
    )
    prints.«f inked»(«s "blue"»).«f forEach»(::«f println»)
}
'''

SAMPLES["Swift"] = r'''«c // A shop for woodblock prints.»
«k import» «m Foundation»

«k let» «n most» = «n 36»

«k struct» «T Print»: «t Codable», «t CustomStringConvertible» {
    «k let» «p title»: «t String»
    «k let» «p year»: «t Int»
    «k let» «p inks»: [«t String»]

    «k var» «p description»: «t String» { «s "»«e \(»title«e )\t\(»year«e )»«s "» }
}

«k extension» [«t Print»] {
    «k func» «F inked»(«a with ink»: «t String») -> «t ArraySlice»<«t Print»> {
        «b self».«f filter» { «b $0».«p year» >= «n 1831» && «b $0».«p inks».«f contains»(ink) }.«f prefix»(«n most»)
    }
}

«k let» file = «k try» «t Data»(«a contentsOf»: «t URL»(«a filePath»: «s "views.json"»))
«k let» prints = «k try» «t JSONDecoder»().«f decode»([«t Print»].«b self», «a from»: file)

«k for» p «k in» prints.«f inked»(«a with»: «s "blue"») {
    «f print»(p)
}
'''

SAMPLES["PHP"] = r'''«b <?php»
«c // A shop for woodblock prints.»
«k namespace» «m Shop»;

«k const» «n MOST» = «n 36»;

«k final readonly class» «T Woodblock»
{
    «k public function» «F __construct»(
        «k public» «t string» «p $title»,
        «k public» «t int» «p $year» = «n 1831»,
        «k public» «t array» «p $inks» = [],
    ) {}

    «k public function» «F label»(): «t string»
    {
        «k return» «s "{»«b $this»->«p title»«s }»«e \t»«s {»«b $this»->«p year»«s }"»;
    }
}

«k function» «F blue»(«t array» «a $prints»): «t array»
{
    $found = «f array_filter»($prints, «k fn»(«a $p») => «f in_array»(«s "blue"», $p->«p inks»));
    «k return» «f array_slice»($found, «n 0», «n MOST»);
}
'''

SAMPLES["Ruby"] = r'''«c # A shop for woodblock prints.»
«k require» «s "json"»

«n MOST» = «n 36»

«T Print» = «t Struct».«f new»(«p :title», «p :year», «p :inks», «p keyword_init:» «n true») «k do»
  «k def» «F blue?»
    year >= «n 1831» && inks.«f include?»(«s "blue"»)
  «k end»

  «k def» «F to_s»
    «s "»«e #{»title«e }\t#{»year«e }»«s "»
  «k end»
«k end»

file = «t File».«f read»(«s "views.json"»)
rows = «m JSON».«f parse»(file, «p symbolize_names:» «n true»)

rows.«f map» { |«a row»| «t Print».«f new»(**row) }
    .«f select»(&«p :blue?»)
    .«f sort_by»(&«p :title»)
    .«f first»(«n MOST»)
    .«f each» { |«a p»| «f puts» p }
'''

SAMPLES["Lua"] = r'''«c -- A shop for woodblock prints.»
«k local» «n MOST» = «n 36»

«k local» «T Print» = {}
«t Print».«p __index» = «t Print»

«k function» «t Print».«F new»(«a title», «a year», «a inks»)
  «k local» p = { «p title» = title, «p year» = year, «p inks» = inks «k or» {} }
  «k return» «f setmetatable»(p, «t Print»)
«k end»

«k function» «t Print»:«F has»(«a ink»)
  «k for» _, name «k in» «f ipairs»(«b self».«p inks») «k do»
    «k if» name == ink «k then return» «n true» «k end»
  «k end»
  «k return» «n false»
«k end»

«k local» prints = { «t Print».«f new»(«s "The Great Wave"», «n 1831», { «s "blue"» }) }

«k for» i = «n 1», «m math».«f min»(#prints, «n MOST») «k do»
  «k local» p = prints[i]
  «k if» p:«f has»(«s "blue"») «k then» «f print»(p.«p title» .. «s "»«e \t»«s "» .. p.«p year») «k end»
«k end»
'''

SAMPLES["Bash"] = r'''«c #!/usr/bin/env bash»
«c # A shop for woodblock prints.»
«k set» -euo pipefail

«k readonly» «n MOST»=«n 36»

«F label»() {
  «k local» title=«b $1» year=«b $2»
  «f printf» «s '%s»«e \t»«s %d»«e \n»«s '» «s "»$title«s "» «s "»$year«s "»
}

«F blue»() {
  «k local» n=«n 0» title year inks
  «k while» IFS=«s $'»«e \t»«s '» «f read» -r title year inks; «k do»
    «k if» (( year >= «n 1831» )) && [[ $inks == *blue* ]]; «k then»
      «f label» «s "»$title«s "» «s "»$year«s "»
      (( ++n < «n MOST» )) || «k break»
    «k fi»
  «k done»
}

file=${«b 1»:-views.tsv}
[[ -r $file ]] || { «f echo» «s "There is no »$file«s "» >&«n 2»; «k exit» «n 1»; }
«f blue» < «s "»$file«s "»
'''

SAMPLES["SQL"] = r'''«c -- A shop for woodblock prints.»
«k CREATE TABLE» «T prints» (
  «p id»    «t INTEGER» «k PRIMARY KEY»,
  «p title» «t TEXT» «k NOT NULL»,
  «p year»  «t INTEGER» «k NOT NULL DEFAULT» «n 1831»
);

«k CREATE TABLE» «T inks» (
  «p print» «t INTEGER» «k NOT NULL REFERENCES» «t prints» («p id»),
  «p name»  «t TEXT» «k NOT NULL»
);

«k WITH» blue «k AS» (
  «k SELECT DISTINCT» «p print» «k FROM» «t inks» «k WHERE» «p name» = «s 'blue'»
)
«k SELECT» p.«p title», p.«p year», «f count»(*) «k OVER» () «k AS» found
«k FROM» «t prints» «k AS» p
«k JOIN» blue «k ON» blue.«p print» = p.«p id»
«k WHERE» p.«p year» >= «n 1831»
«k ORDER BY» p.«p year», p.«p title»
«k LIMIT» «n 36»;
'''
