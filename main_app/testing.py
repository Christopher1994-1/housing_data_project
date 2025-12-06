import pandas as pd
import sqlite3
import plotly.express as px



df = pd.read_excel("hpi_at_national.xlsx", header=None)


# print(df.iloc[6:, 2])
print(df.columns)
df.columns = ["Year", "Change", "HPI", 'balh', 'boob']

print()
print(df.columns)



# # Replace "X" and "Y" with your actual column names
fig = px.scatter(df, x="Year", y="HPI", title="Cumulative Annual Housing Appreciation")
fig.write_html("caha.html", auto_open=True)
html_str = fig.to_html(include_plotlyjs="cdn", full_html=False)

with open("my_page.html", "w", encoding="utf-8") as f:
    f.write(f"""
        <div class="my-plot-wrapper" style="width:80%;">
          <h1>My Plot</h1>
          {html_str}
        </div>
    """)


# print(fig)

# # Save as a standalone HTML file
# fig.write_html("my_point_plot.html", auto_open=True)
